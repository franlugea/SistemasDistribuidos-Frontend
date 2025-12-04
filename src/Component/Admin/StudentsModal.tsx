import React, { useState, useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { X, Search } from 'lucide-react';
import type {ClaseDto, InscriptoDto} from '../../types/Clases.ts';
import * as api from '../../services/api';

interface StudentsModalProps {
    classItem: ClaseDto;
    onClose: () => void;
}

const StudentsModal: React.FC<StudentsModalProps> = ({ classItem, onClose }) => {
    const { getAccessTokenSilently } = useAuth0();
    const [students, setStudents] = useState<InscriptoDto[]>([]);
    const [filteredStudents, setFilteredStudents] = useState<InscriptoDto[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                setLoading(true);
                const data = await api.getInscriptosClase(classItem.id, getAccessTokenSilently);
                setStudents(data);
                setFilteredStudents(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Error al cargar inscriptos');
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, [classItem.id]);

    // Filtrar estudiantes cuando cambia el término de búsqueda
    useEffect(() => {
        if (searchTerm.trim() === '') {
            setFilteredStudents(students);
        } else {
            const filtered = students.filter(student =>
                student.nombre.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredStudents(filtered);
        }
    }, [searchTerm, students]);

    const cuposOcupados = classItem.cupoMaximo - classItem.cupoDisponible;

    const formatDateTime = (dateTimeString: string) => {
        try {
            const date = new Date(dateTimeString);
            return date.toLocaleString('es-AR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            });
        } catch (error) {
            console.log(error)
            return dateTimeString;
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Inscriptos - {classItem.actividadFisica.nombre}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="mb-4 pb-4 border-b border-gray-200">
                    <p className="text-gray-600">
                        <span className="font-semibold">{cuposOcupados}</span> de{' '}
                        <span className="font-semibold">{classItem.cupoMaximo}</span> cupos ocupados
                    </p>
                </div>

                {/* Buscador */}
                <div className="mb-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Buscar por nombre..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    {searchTerm && (
                        <p className="text-sm text-gray-600 mt-2">
                            Mostrando {filteredStudents.length} de {students.length} inscriptos
                        </p>
                    )}
                </div>

                {loading ? (
                    <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-gray-500">Cargando inscriptos...</p>
                    </div>
                ) : error ? (
                    <div className="text-center py-8">
                        <p className="text-red-600">{error}</p>
                    </div>
                ) : filteredStudents.length > 0 ? (
                    <div className="space-y-3">
                        {filteredStudents.map((student, index) => (
                            <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
                                <div className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <p className="font-semibold text-gray-800 text-lg">{student.nombre}</p>
                                        <p className="text-sm text-gray-600 mt-1">{student.email}</p>
                                    </div>
                                    <div className="text-right ml-4">
                                        <p className="text-xs text-gray-500 uppercase tracking-wide">Inscripción</p>
                                        <p className="text-sm font-medium text-gray-700 mt-1">
                                            {formatDateTime(student.fechaInscripcion)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : searchTerm ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">
                            No se encontraron inscriptos con el nombre "{searchTerm}"
                        </p>
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">No hay estudiantes inscriptos aún</p>
                    </div>
                )}

                <button
                    onClick={onClose}
                    className="w-full mt-6 py-2 px-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                >
                    Cerrar
                </button>
            </div>
        </div>
    );
};

export default StudentsModal;