package com.aluracursos.forohub.foro_hub.domain.usuario;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record DatosRegistroUsuario(
        @NotBlank String login,
        @NotBlank String clave,
        @NotBlank String nombre,
        @NotBlank @Email String email
) {}
