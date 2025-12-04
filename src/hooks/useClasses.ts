import { useState, useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import type {ClaseDto} from '../types/Clases.ts';
import * as api from '../services/api';


export const useClasses = () => {
    const { getAccessTokenSilently } = useAuth0();
    const [classes, setClasses] = useState<ClaseDto[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchClasses = async () => {
        try {
            setLoading(true);
            const data = await api.getClases(getAccessTokenSilently);
            setClasses(data);
            setError(null);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error desconocido');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchClasses();
    }, []);

    return { classes, loading, error, setClasses, refetch: fetchClasses };
};


export const useEnrolledClasses = () => {
    const { getAccessTokenSilently } = useAuth0();
    const [enrolledClasses, setEnrolledClasses] = useState<ClaseDto[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchEnrolledClasses = async () => {
        try {
            setLoading(true);
            const data = await api.getMisClases(getAccessTokenSilently);
            setEnrolledClasses(data);
            setError(null);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error desconocido');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEnrolledClasses();
    }, []);

    return { enrolledClasses, loading, error, refetch: fetchEnrolledClasses };
};