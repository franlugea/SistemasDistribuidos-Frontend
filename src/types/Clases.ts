export interface InscriptoDto {
    nombre: string;
    email: string;
    fechaInscripcion: string;
}

export interface ActividadFisicaDto {
    id: number;
    nombre: string;
}

export interface ClaseDto {
    id: number;
    cupoMaximo: number;
    cupoDisponible: number;
    instructor: string;
    diaSemana: string;
    horaInicio: string;
    horaFinal: string;
    estadoClase: string;
    actividadFisica: ActividadFisicaDto;
}

export interface CrearClaseDto {
    cupoMaximo: number;
    instructor: string;
    diaSemana: string;
    estadoClase: string;
    horaInicio: string;
    horaFinal: string;
    actividadFisicaId: number;
}

// DTO para editar clase (sin actividadFisicaId)
export interface EditarClaseDto {
    cupoMaximo: number;
    instructor: string;
    diaSemana: string;
    horaInicio: string;
    horaFinal: string;
    estadoClase: string;
}

export interface ClassFormData {
    cupoMaximo: string;
    instructor: string;
    diaSemana: string;
    estadoClase: string;
    horaInicio: string;
    horaFinal: string;
    actividadFisicaId: string;
}

// Form data específico para edición (sin actividadFisicaId)
export interface EditClassFormData {
    cupoMaximo: string;
    instructor: string;
    diaSemana: string;
    estadoClase: string;
    horaInicio: string;
    horaFinal: string;
}


export const DiaSemana = {
    LUNES: 'LUNES',
    MARTES: 'MARTES',
    MIERCOLES: 'MIERCOLES',
    JUEVES: 'JUEVES',
    VIERNES: 'VIERNES'
} as const;


export const EstadoClaseEnum = {
    ACTIVA: 'ACTIVA',
    INACTIVA: 'INACTIVA',
    CANCELADA: 'CANCELADA'
} as const;

export type DiaSemanaType = typeof DiaSemana[keyof typeof DiaSemana];
export type EstadoClaseType = typeof EstadoClaseEnum[keyof typeof EstadoClaseEnum];