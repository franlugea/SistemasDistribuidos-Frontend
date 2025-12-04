import React, { useState, useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import Header from '../Component/Layout/Header';
import UserClassCard from '../Component/User/UserClassCard';
import EnrolledClassCard from '../Component/User/EnrolledClassCard';
import type {ClaseDto} from '../types/Clases.ts';
import * as api from '../services/api';

interface UserDashboardProps {
    onToggleView: () => void;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ onToggleView }) => {
    const { getAccessTokenSilently } = useAuth0();
    const [allClasses, setAllClasses] = useState<ClaseDto[]>([]);
    const [enrolledClasses, setEnrolledClasses] = useState<ClaseDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [clasesDisponibles, misClases] = await Promise.all([
                api.getClasesUser(getAccessTokenSilently),
                api.getMisClases(getAccessTokenSilently)
            ]);
            setAllClasses(clasesDisponibles);
            setEnrolledClasses(misClases);
            setError(null);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error desconocido');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleEnroll = async (classId: number) => {
        try {
            await api.inscribirEnClase(classId, getAccessTokenSilently);
            alert('¡Inscripción exitosa!');
            fetchData(); // Recargar datos
        } catch (error) {
            alert('Error al inscribirse en la clase. Es posible que ya estés inscripto o la clase esté llena.');
            console.error(error);
        }
    };

    const handleCancelEnrollment = async (classId: number) => {
        if (!window.confirm('¿Estás seguro de que deseas cancelar tu inscripción a esta clase?')) {
            return;
        }

        try {
            await api.cancelarInscripcion(classId, getAccessTokenSilently);
            alert('Inscripción cancelada exitosamente');
            fetchData(); // Recargar datos
        } catch (error) {
            alert('Error al cancelar la inscripción');
            console.error(error);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Cargando clases...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                    <p className="text-xl text-red-600 mb-4">Error: {error}</p>
                    <button
                        onClick={fetchData}
                        className="py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        Reintentar
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100">
            <Header isAdmin={false} onToggleView={onToggleView} />

            <main className="max-w-7xl mx-auto px-4 py-8">
                {/* Sección: Mis Clases Inscritas */}
                {enrolledClasses.length > 0 && (
                    <section className="mb-12">
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold text-gray-800">Mis Clases</h2>
                            <p className="text-gray-600 mt-1">Clases en las que estás inscripto</p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {enrolledClasses.map((classItem) => (
                                <EnrolledClassCard
                                    key={classItem.id}
                                    classItem={classItem}
                                    onCancelEnrollment={handleCancelEnrollment}
                                />
                            ))}
                        </div>
                    </section>
                )}

                {/* Sección: Clases Disponibles */}
                <section>
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-gray-800">Clases Disponibles</h2>
                        <p className="text-gray-600 mt-1">Explora y únete a nuevas clases</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {allClasses.map((classItem) => (
                            <UserClassCard
                                key={classItem.id}
                                classItem={classItem}
                                onEnroll={handleEnroll}
                            />
                        ))}
                    </div>

                    {allClasses.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-gray-500 text-lg">No hay clases disponibles</p>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
};

export default UserDashboard;