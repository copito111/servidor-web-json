package com.example.gestion_academica.service;

import com.example.gestion_academica.model.Aprendiz;
import com.example.gestion_academica.model.Programa;
import com.example.gestion_academica.repository.AprendizRepository;
import com.example.gestion_academica.repository.ProgramaRepository;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

/**
 * Carga inicial idempotente de registros equivalentes a db.json cuando la base está vacía.
 */
@Component
@Profile("!test")
public class DataInitializer implements ApplicationRunner {

    private final ProgramaRepository programaRepository;
    private final AprendizRepository aprendizRepository;

    public DataInitializer(ProgramaRepository programaRepository, AprendizRepository aprendizRepository) {
        this.programaRepository = programaRepository;
        this.aprendizRepository = aprendizRepository;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (programaRepository.count() == 0) {
            programaRepository.saveAll(List.of(
                    new Programa("Análisis y Desarrollo de Software", "ADSO", "Tecnólogo", 24, true),
                    new Programa("Desarrollo de Sistemas de Información", "DSI", "Técnico", 15, true)
            ));
        }

        if (aprendizRepository.count() == 0) {
            aprendizRepository.saveAll(List.of(
                    new Aprendiz(
                            "1001234567",
                            "Juan David",
                            "Pérez López",
                            "juan.perez@example.com",
                            "3001234567",
                            LocalDate.of(2003, 5, 15),
                            "Neiva",
                            "Activo"
                    ),
                    new Aprendiz(
                            "1002345678",
                            "María Fernanda",
                            "Gómez Ruiz",
                            "maria.gomez@example.com",
                            "3109876543",
                            LocalDate.of(2002, 8, 20),
                            "Pitalito",
                            "Activo"
                    ),
                    new Aprendiz(
                            "1003456789",
                            "Andrés Felipe",
                            "Rodríguez Díaz",
                            "andres.rodriguez@example.com",
                            "3204567890",
                            LocalDate.of(2004, 1, 10),
                            "Neiva",
                            "Inactivo"
                    )
            ));
        }
    }
}
