package com.example.gestion_academica.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;

/**
 * Registro de control para garantizar que la carga inicial de ejemplo se ejecute una sola vez.
 */
@Entity
@Table(name = "seed_control")
public class SeedControl {

    @Id
    @Column(name = "clave", length = 64, nullable = false)
    private String clave;

    @Column(name = "ejecutado_en", nullable = false)
    private Instant ejecutadoEn;

    public SeedControl() {
    }

    public SeedControl(String clave, Instant ejecutadoEn) {
        this.clave = clave;
        this.ejecutadoEn = ejecutadoEn;
    }

    public String getClave() {
        return clave;
    }

    public void setClave(String clave) {
        this.clave = clave;
    }

    public Instant getEjecutadoEn() {
        return ejecutadoEn;
    }

    public void setEjecutadoEn(Instant ejecutadoEn) {
        this.ejecutadoEn = ejecutadoEn;
    }
}
