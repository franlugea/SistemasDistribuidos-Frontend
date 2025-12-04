import type {ClaseDto, CrearClaseDto, EditarClaseDto, InscriptoDto, ActividadFisicaDto} from '../types/Clases.ts';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const getAuthHeaders = async (getAccessTokenSilently?: () => Promise<string>) => {
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
    };

    if (getAccessTokenSilently) {
        try {
            const token = await getAccessTokenSilently();
            headers['Authorization'] = `Bearer ${token}`;
        } catch (error) {
            console.error('Error al obtener token:', error);
        }
    }

    return headers;
};

const handleResponse = async (response: Response) => {
    if (!response.ok) {
        let errorMessage = `Error ${response.status}: ${response.statusText}`;
        try {
            const contentType = response.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
                const errorData = await response.json();
                errorMessage = errorData.message || errorData.error || errorMessage;
            } else {
                const textError = await response.text();
                errorMessage = textError || errorMessage;
            }
        } catch (e) {
            return console.error('Error:', e);
        }
        throw new Error(errorMessage);
    }

    // Si la respuesta es exitosa pero no tiene contenido
    if (response.status === 204 || response.status === 200) {
        const contentType = response.headers.get('content-type');
        // Si no es JSON, retornar null
        if (!contentType || !contentType.includes('application/json')) {
            return null;
        }
        // Verificar si hay contenido
        const text = await response.text();
        if (!text || text.trim() === '') {
            return null;
        }
        // Si hay contenido, parsearlo como JSON
        try {
            return JSON.parse(text);
        } catch (e) {
            return console.error('Error:', e);
        }
    }

    return response.json();
};

export const getActividadesFisicas = async (getAccessTokenSilently?: () => Promise<string>): Promise<ActividadFisicaDto[]> => {
    const headers = await getAuthHeaders(getAccessTokenSilently);
    const response = await fetch(`${API_URL}/api/actividades`, { headers });
    return handleResponse(response);
};

export const getClases = async (getAccessTokenSilently?: () => Promise<string>): Promise<ClaseDto[]> => {
    const headers = await getAuthHeaders(getAccessTokenSilently);
    const response = await fetch(`${API_URL}/api/clases`, { headers });
    return handleResponse(response);
};

export const getClasesUser = async (getAccessTokenSilently?: () => Promise<string>): Promise<ClaseDto[]> => {
    const headers = await getAuthHeaders(getAccessTokenSilently);
    const response = await fetch(`${API_URL}/api/clases/usuario`, { headers });
    return handleResponse(response);
};

export const getMisClases = async (getAccessTokenSilently?: () => Promise<string>): Promise<ClaseDto[]> => {
    const headers = await getAuthHeaders(getAccessTokenSilently);
    const response = await fetch(`${API_URL}/api/inscripcion/clases`, { headers });
    return handleResponse(response);
};

export const createClase = async (
    claseData: CrearClaseDto,
    getAccessTokenSilently?: () => Promise<string>
): Promise<ClaseDto> => {
    const headers = await getAuthHeaders(getAccessTokenSilently);
    const response = await fetch(`${API_URL}/api/clases`, {
        method: 'POST',
        headers,
        body: JSON.stringify(claseData)
    });
    return handleResponse(response);
};

export const updateClase = async (
    idClase: number,
    claseData: EditarClaseDto,
    getAccessTokenSilently?: () => Promise<string>
): Promise<ClaseDto> => {
    const headers = await getAuthHeaders(getAccessTokenSilently);
    const response = await fetch(`${API_URL}/api/clases/${idClase}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify(claseData)
    });
    return handleResponse(response);
};

export const deleteClase = async (
    idClase: number,
    getAccessTokenSilently?: () => Promise<string>
): Promise<void> => {
    const headers = await getAuthHeaders(getAccessTokenSilently);
    const response = await fetch(`${API_URL}/api/clases/${idClase}`, {
        method: 'DELETE',
        headers
    });
    await handleResponse(response);
};

export const inscribirEnClase = async (
    idClase: number,
    getAccessTokenSilently?: () => Promise<string>
): Promise<void> => {
    const headers = await getAuthHeaders(getAccessTokenSilently);
    const response = await fetch(`${API_URL}/api/inscripcion/${idClase}/inscribir`, {
        method: 'POST',
        headers
    });
    await handleResponse(response);
};

export const cancelarInscripcion = async (
    idClase: number,
    getAccessTokenSilently?: () => Promise<string>
): Promise<void> => {
    const headers = await getAuthHeaders(getAccessTokenSilently);
    const response = await fetch(`${API_URL}/api/inscripcion/${idClase}/anular`, {
        method: 'POST',
        headers
    });
    await handleResponse(response);
};

export const getInscriptosClase = async (
    idClase: number,
    getAccessTokenSilently?: () => Promise<string>
): Promise<InscriptoDto[]> => {
    const headers = await getAuthHeaders(getAccessTokenSilently);
    const response = await fetch(`${API_URL}/api/inscripcion/${idClase}`, { headers });
    return handleResponse(response);
};
