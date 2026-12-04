package com.example.gestion_academica.service;

import com.example.gestion_academica.model.Aprendiz;
import com.example.gestion_academica.model.Programa;
import com.example.gestion_academica.model.SeedControl;
import com.example.gestion_academica.repository.AprendizRepository;
import com.example.gestion_academica.repository.ProgramaRepository;
import com.example.gestion_academica.repository.SeedControlRepository;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

/**
 * Carga inicial única de registros equivalentes a db.json solo al inicializar una base nueva.
 */
@Component
@Profile("!test")
public class DataInitializer implements ApplicationRunner {

    public static final String INITIAL_SEED_KEY = "SEED_INICIAL_V1";

    private final ProgramaRepository programaRepository;
    private final AprendizRepository aprendizRepository;
    private final SeedControlRepository seedControlRepository;

    public DataInitializer(
            ProgramaRepository programaRepository,
            AprendizRepository aprendizRepository,
            SeedControlRepository seedControlRepository
    ) {
        this.programaRepository = programaRepository;
        this.aprendizRepository = aprendizRepository;
        this.seedControlRepository = seedControlRepository;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (seedControlRepository.existsById(INITIAL_SEED_KEY)) {
            return;
        }

        if (programaRepository.count() == 0 && aprendizRepository.count() == 0) {
            programaRepository.saveAll(List.of(
                    new Programa("Análisis y Desarrollo de Software", "ADSO", "Tecnólogo", 24, true),
                    new Programa("Desarrollo de Sistemas de Información", "DSI", "Técnico", 15, true)
            ));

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

        seedControlRepository.save(new SeedControl(INITIAL_SEED_KEY, Instant.now()));
    }
}
