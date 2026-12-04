package com.example.gestion_academica.repository;

import com.example.gestion_academica.model.Programa;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repositorio Spring Data JPA para la entidad Programa.
 */
@Repository
public interface ProgramaRepository extends JpaRepository<Programa, Long> {

    boolean existsByCodigoIgnoreCase(String codigo);

    boolean existsByCodigoIgnoreCaseAndIdNot(String codigo, Long id);
}
