package com.example.gestion_academica.service;

/**
 * Excepción de negocio lanzada cuando la solicitud incumple reglas de validación.
 */
public class BadRequestException extends RuntimeException {

    public BadRequestException(String message) {
        super(message);
    }
}
