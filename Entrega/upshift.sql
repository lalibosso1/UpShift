-- Gerado por Oracle SQL Developer Data Modeler 24.3.1.351.0831
--   em:        2025-11-20 21:48:29 BRT
--   site:      Oracle Database 11g
--   tipo:      Oracle Database 11g



-- predefined type, no DDL - MDSYS.SDO_GEOMETRY

-- predefined type, no DDL - XMLTYPE

CREATE TABLE " TB_CHECKING_BEMESTAR" 
    ( 
     id_checkin    NUMBER  NOT NULL , 
     fk_id_usuario NUMBER  NOT NULL , 
     humor         NUMBER (2)  NOT NULL , 
     energia       NUMBER (2)  NOT NULL , 
     estresse      NUMBER (2)  NOT NULL , 
     data_checkin  DATE  NOT NULL 
    ) 
;

ALTER TABLE " TB_CHECKING_BEMESTAR" 
    ADD CONSTRAINT TB_CHECKING_BEMESTAR_PK PRIMARY KEY ( id_checkin ) ;

CREATE TABLE TB_PROGRESSO_TRILHA 
    ( 
     id_progresso  NUMBER  NOT NULL , 
     fk_id_usuario NUMBER  NOT NULL , 
     fk_id_trilha  NUMBER  NOT NULL , 
     status        VARCHAR2 (200)  NOT NULL , 
     xp            NUMBER  NOT NULL 
    ) 
;

ALTER TABLE TB_PROGRESSO_TRILHA 
    ADD CONSTRAINT TB_PROGRESSO_TRILHA_PK PRIMARY KEY ( id_progresso ) ;

CREATE TABLE TB_TRILHA 
    ( 
     id_trilha    NUMBER  NOT NULL , 
     nome_trilha  VARCHAR2 (100)  NOT NULL , 
     area         VARCHAR2 (100)  NOT NULL , 
     nivel_trilha NUMBER  NOT NULL 
    ) 
;

ALTER TABLE TB_TRILHA 
    ADD CONSTRAINT TB_TRILHA_PK PRIMARY KEY ( id_trilha ) ;

CREATE TABLE TB_USUARIO 
    ( 
     id_usuario            NUMBER  NOT NULL , 
     nome_usuario          VARCHAR2 (200)  NOT NULL , 
     email                 VARCHAR2 (200)  NOT NULL , 
     senha                 VARCHAR2 (200)  NOT NULL , 
     objetivo_profissional VARCHAR2 (200) 
    ) 
;

ALTER TABLE TB_USUARIO 
    ADD CONSTRAINT TB_USUARIO_PK PRIMARY KEY ( id_usuario ) ;

--  ERROR: FK name length exceeds maximum allowed length(30) 
ALTER TABLE " TB_CHECKING_BEMESTAR" 
    ADD CONSTRAINT " TB_CHECKING_BEMESTAR_TB_USUARIO_FK" FOREIGN KEY 
    ( 
     fk_id_usuario
    ) 
    REFERENCES TB_USUARIO 
    ( 
     id_usuario
    ) 
;

--  ERROR: FK name length exceeds maximum allowed length(30) 
ALTER TABLE TB_PROGRESSO_TRILHA 
    ADD CONSTRAINT TB_PROGRESSO_TRILHA_TB_TRILHA_FK FOREIGN KEY 
    ( 
     fk_id_trilha
    ) 
    REFERENCES TB_TRILHA 
    ( 
     id_trilha
    ) 
;

--  ERROR: FK name length exceeds maximum allowed length(30) 
ALTER TABLE TB_PROGRESSO_TRILHA 
    ADD CONSTRAINT TB_PROGRESSO_TRILHA_TB_USUARIO_FK FOREIGN KEY 
    ( 
     fk_id_usuario
    ) 
    REFERENCES TB_USUARIO 
    ( 
     id_usuario
    ) 
;



-- Relatório do Resumo do Oracle SQL Developer Data Modeler: 
-- 
-- CREATE TABLE                             4
-- CREATE INDEX                             0
-- ALTER TABLE                              7
-- CREATE VIEW                              0
-- ALTER VIEW                               0
-- CREATE PACKAGE                           0
-- CREATE PACKAGE BODY                      0
-- CREATE PROCEDURE                         0
-- CREATE FUNCTION                          0
-- CREATE TRIGGER                           0
-- ALTER TRIGGER                            0
-- CREATE COLLECTION TYPE                   0
-- CREATE STRUCTURED TYPE                   0
-- CREATE STRUCTURED TYPE BODY              0
-- CREATE CLUSTER                           0
-- CREATE CONTEXT                           0
-- CREATE DATABASE                          0
-- CREATE DIMENSION                         0
-- CREATE DIRECTORY                         0
-- CREATE DISK GROUP                        0
-- CREATE ROLE                              0
-- CREATE ROLLBACK SEGMENT                  0
-- CREATE SEQUENCE                          0
-- CREATE MATERIALIZED VIEW                 0
-- CREATE MATERIALIZED VIEW LOG             0
-- CREATE SYNONYM                           0
-- CREATE TABLESPACE                        0
-- CREATE USER                              0
-- 
-- DROP TABLESPACE                          0
-- DROP DATABASE                            0
-- 
-- REDACTION POLICY                         0
-- 
-- ORDS DROP SCHEMA                         0
-- ORDS ENABLE SCHEMA                       0
-- ORDS ENABLE OBJECT                       0
-- 
-- ERRORS                                   3
-- WARNINGS                                 0
