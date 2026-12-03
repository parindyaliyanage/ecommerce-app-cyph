package com.shopco.cart.controller;

import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import org.springframework.transaction.annotation.Transactional;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Rebuilds the cart from the design (Gradient Graphic T-shirt, Checkered Shirt, Skinny Fit Jeans
 * with promo code SAVE20). Each test is rolled back, so no carts stay in the database.
 */
@SpringBootTest
@ActiveProfiles("test")
@AutoConfigureMockMvc
@Transactional
class CartControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void createsEmptyCart() throws Exception {
        mockMvc.perform(post("/api/carts"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNotEmpty())
                .andExpect(jsonPath("$.items").isEmpty())
                .andExpect(jsonPath("$.summary.total").value(0));
    }

    @Test
    void buildsTheCartFromTheDesign() throws Exception {
        String cartId = createCart();

        addItem(cartId, productId("gradient-graphic-t-shirt"), colorId("White"), sizeId("Large"), 1);
        addItem(cartId, productId("checkered-shirt"), colorId("Red"), sizeId("Medium"), 1);
        addItem(cartId, productId("skinny-fit-jeans"), colorId("Blue"), sizeId("Large"), 1);

        mockMvc.perform(put("/api/carts/{id}/promo-code", cartId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"code\": \"save20\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.items.length()").value(3))
                .andExpect(jsonPath("$.items[0].productName").value("Gradient Graphic T-shirt"))
                .andExpect(jsonPath("$.items[0].sizeName").value("Large"))
                .andExpect(jsonPath("$.items[0].colorName").value("White"))
                .andExpect(jsonPath("$.summary.subtotal").value(565.0))
                .andExpect(jsonPath("$.summary.promoCode").value("SAVE20"))
                .andExpect(jsonPath("$.summary.discountPercent").value(20))
                .andExpect(jsonPath("$.summary.discount").value(113.0))
                .andExpect(jsonPath("$.summary.deliveryFee").value(15.0))
                .andExpect(jsonPath("$.summary.total").value(467.0));
    }

    @Test
    void increasesQuantityWhenSameItemIsAddedAgain() throws Exception {
        String cartId = createCart();
        long jeans = productId("skinny-fit-jeans");

        addItem(cartId, jeans, colorId("Blue"), sizeId("Large"), 1);
        addItem(cartId, jeans, colorId("Blue"), sizeId("Large"), 2)
                .andExpect(jsonPath("$.items.length()").value(1))
                .andExpect(jsonPath("$.items[0].quantity").value(3))
                .andExpect(jsonPath("$.items[0].lineTotal").value(720.0));
    }

    @Test
    void updatesAndRemovesItems() throws Exception {
        String cartId = createCart();
        String response = addItem(cartId, productId("checkered-shirt"), colorId("Red"), sizeId("Medium"), 1)
                .andReturn().getResponse().getContentAsString();
        Integer itemId = JsonPath.read(response, "$.items[0].id");

        mockMvc.perform(patch("/api/carts/{id}/items/{itemId}", cartId, itemId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"quantity\": 2}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.items[0].quantity").value(2))
                .andExpect(jsonPath("$.summary.subtotal").value(360.0));

        mockMvc.perform(delete("/api/carts/{id}/items/{itemId}", cartId, itemId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.items").isEmpty());
    }

    @Test
    void rejectsColorThatProductIsNotSoldIn() throws Exception {
        String cartId = createCart();

        addItem(cartId, productId("skinny-fit-jeans"), colorId("Pink"), sizeId("Large"), 1)
                .andExpect(status().isBadRequest());
    }

    @Test
    void rejectsInvalidPromoCode() throws Exception {
        String cartId = createCart();

        mockMvc.perform(put("/api/carts/{id}/promo-code", cartId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"code\": \"FREESTUFF\"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void rejectsQuantityOutOfRange() throws Exception {
        String cartId = createCart();

        addItem(cartId, productId("skinny-fit-jeans"), colorId("Blue"), sizeId("Large"), 0)
                .andExpect(status().isBadRequest());
    }

    @Test
    void returns404ForUnknownCart() throws Exception {
        mockMvc.perform(get("/api/carts/{id}", "00000000-0000-0000-0000-000000000000"))
                .andExpect(status().isNotFound());
    }

    private String createCart() throws Exception {
        String response = mockMvc.perform(post("/api/carts"))
                .andReturn().getResponse().getContentAsString();
        return JsonPath.read(response, "$.id");
    }

    private ResultActions addItem(String cartId, long productId, long colorId, long sizeId, int quantity) throws Exception {
        String body = """
                {"productId": %d, "colorId": %d, "sizeId": %d, "quantity": %d}
                """.formatted(productId, colorId, sizeId, quantity);
        return mockMvc.perform(post("/api/carts/{id}/items", cartId)
                .contentType(MediaType.APPLICATION_JSON)
                .content(body));
    }

    // Ids are looked up through the API instead of being hard-coded
    private long productId(String slug) throws Exception {
        String response = mockMvc.perform(get("/api/products/{slug}", slug))
                .andReturn().getResponse().getContentAsString();
        return ((Number) JsonPath.read(response, "$.id")).longValue();
    }

    private long colorId(String name) throws Exception {
        return filterId("colors", name);
    }

    private long sizeId(String name) throws Exception {
        return filterId("sizes", name);
    }

    private long filterId(String list, String name) throws Exception {
        String response = mockMvc.perform(get("/api/filters"))
                .andReturn().getResponse().getContentAsString();
        java.util.List<Number> ids = JsonPath.read(response, "$." + list + "[?(@.name == '" + name + "')].id");
        return ids.get(0).longValue();
    }
}
