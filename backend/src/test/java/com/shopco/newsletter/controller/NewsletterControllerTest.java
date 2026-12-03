package com.shopco.newsletter.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import org.springframework.transaction.annotation.Transactional;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@ActiveProfiles("test")
@AutoConfigureMockMvc
@Transactional
class NewsletterControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void subscribesAndStoresEmailInLowerCase() throws Exception {
        subscribe("  New.Customer@Example.com ")
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").exists())
                .andExpect(jsonPath("$.email").value("new.customer@example.com"))
                .andExpect(jsonPath("$.subscribedAt").exists());
    }

    @Test
    void rejectsEmailThatIsAlreadySubscribed() throws Exception {
        subscribe("repeat@example.com").andExpect(status().isCreated());

        subscribe("REPEAT@example.com")
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.message").value("This email is already subscribed"));
    }

    @Test
    void rejectsInvalidEmail() throws Exception {
        subscribe("not-an-email")
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors[0].field").value("email"))
                .andExpect(jsonPath("$.fieldErrors[0].message").value("must be a well-formed email address"));
    }

    private ResultActions subscribe(String email) throws Exception {
        return mockMvc.perform(post("/api/newsletter/subscriptions")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\": \"" + email + "\"}"));
    }
}
