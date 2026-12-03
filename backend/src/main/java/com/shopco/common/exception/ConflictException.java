package com.shopco.common.exception;

/**
 * The request conflicts with existing data, e.g. an email that is already subscribed.
 * Returned as 409 Conflict by GlobalExceptionHandler.
 */
public class ConflictException extends RuntimeException {

    public ConflictException(String message) {
        super(message);
    }
}
