package com.shopco.common.exception;

/**
 * The request is well-formed but breaks a business rule, e.g. an invalid promo code.
 * Returned as 400 Bad Request by GlobalExceptionHandler.
 */
public class BadRequestException extends RuntimeException {

    public BadRequestException(String message) {
        super(message);
    }
}
