package com.example.gestion_academica.repository;

import com.example.gestion_academica.model.Aprendiz;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repositorio Spring Data JPA para la entidad Aprendiz.
 */
@Repository
public interface AprendizRepository extends JpaRepository<Aprendiz, Long> {

    boolean existsByDocumento(String documento);

    boolean existsByDocumentoAndIdNot(String documento, Long id);

    /**
     * Consulta parametrizada JPQL para buscar aprendices por nombres, apellidos o documento.
     */
    @Query("""
            SELECT a FROM Aprendiz a
            WHERE LOWER(a.nombres) LIKE LOWER(CONCAT('%', :texto, '%'))
               OR LOWER(a.apellidos) LIKE LOWER(CONCAT('%', :texto, '%'))
               OR LOWER(a.documento) LIKE LOWER(CONCAT('%', :texto, '%'))
               OR LOWER(CONCAT(a.nombres, ' ', a.apellidos)) LIKE LOWER(CONCAT('%', :texto, '%'))
            ORDER BY a.id ASC
            """)
    List<Aprendiz> buscarPorTexto(@Param("texto") String texto);
}
