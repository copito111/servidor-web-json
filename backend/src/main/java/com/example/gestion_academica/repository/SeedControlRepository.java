package com.example.gestion_academica.repository;

import com.example.gestion_academica.model.SeedControl;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repositorio para el control persistente de inicialización de datos de ejemplo.
 */
@Repository
public interface SeedControlRepository extends JpaRepository<SeedControl, String> {
}
