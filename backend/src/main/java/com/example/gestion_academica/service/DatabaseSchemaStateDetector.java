package com.example.gestion_academica.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.BeansException;
import org.springframework.beans.factory.config.BeanPostProcessor;
import org.springframework.stereotype.Component;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.ResultSet;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Inspecciona el esquema antes de que Hibernate ejecute ddl-auto=update para distinguir
 * una base de datos recién creada de una base existente (por ejemplo, migrada desde v1.3.0).
 */
@Component
public class DatabaseSchemaStateDetector implements BeanPostProcessor {

    private static final Logger LOGGER = LoggerFactory.getLogger(DatabaseSchemaStateDetector.class);

    private final AtomicBoolean inspected = new AtomicBoolean(false);
    private volatile boolean freshDatabaseAtStartup = false;

    @Override
    public Object postProcessAfterInitialization(Object bean, String beanName) throws BeansException {
        if (bean instanceof DataSource dataSource && inspected.compareAndSet(false, true)) {
            this.freshDatabaseAtStartup = detectFreshDatabase(dataSource);
        }
        return bean;
    }

    public boolean isFreshDatabaseAtStartup() {
        return freshDatabaseAtStartup;
    }

    public static boolean detectFreshDatabase(DataSource dataSource) {
        try (Connection connection = dataSource.getConnection()) {
            DatabaseMetaData metaData = connection.getMetaData();
            Set<String> existingTables = new HashSet<>();
            try (ResultSet tables = metaData.getTables(
                    connection.getCatalog(),
                    connection.getSchema(),
                    null,
                    new String[]{"TABLE"}
            )) {
                while (tables.next()) {
                    String tableName = tables.getString("TABLE_NAME");
                    if (tableName != null) {
                        existingTables.add(tableName.toLowerCase(Locale.ROOT));
                    }
                }
            }
            boolean hasAprendices = existingTables.contains("aprendices");
            boolean hasProgramas = existingTables.contains("programas");
            boolean hasSeedControl = existingTables.contains("seed_control");
            boolean isFresh = !hasAprendices && !hasProgramas && !hasSeedControl;
            LOGGER.info(
                    "Detección previa de esquema: freshDatabase={} (aprendices={}, programas={}, seed_control={})",
                    isFresh, hasAprendices, hasProgramas, hasSeedControl
            );
            return isFresh;
        } catch (Exception ex) {
            LOGGER.warn("No se pudo inspeccionar el esquema previo; se omite la carga inicial por seguridad.", ex);
            return false;
        }
    }
}
