import React, { useState, useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { X } from 'lucide-react';
import {type ClassFormData, DiaSemana, EstadoClaseEnum, type ActividadFisicaDto } from '../../types/Clases.ts';
import * as api from '../../services/api';

interface ClassFormModalProps {
    formData: ClassFormData;
    isEdit?: boolean;
    onSubmit: () => void;
    onClose: () => void;
    onChange: (field: keyof ClassFormData, value: string) => void;
}

const ClassFormModal: React.FC<ClassFormModalProps> = ({
                                                           formData,
                                                           isEdit = false,
                                                           onSubmit,
                                                           onClose,
                                                           onChange
                                                       }) => {
    const { getAccessTokenSilently } = useAuth0();
    const [actividades, setActividades] = useState<ActividadFisicaDto[]>([]);
    const [loadingActividades, setLoadingActividades] = useState(true);

    useEffect(() => {
        const fetchActividades = async () => {
            try {
                setLoadingActividades(true);
                const data = await api.getActividadesFisicas(getAccessTokenSilently);
                setActividades(data);
            } catch (error) {
                console.error('Error al cargar actividades:', error);
                alert('Error al cargar las actividades físicas');
            } finally {
                setLoadingActividades(false);
            }
        };

        fetchActividades();
    }, []);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-800">
                        {isEdit ? 'Editar Clase' : 'Crear Nueva Clase'}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Actividad Física *
                        </label>
                        {loadingActividades ? (
                            <div className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500">
                                Cargando actividades...
                            </div>
                        ) : (
                            <select
                                value={formData.actividadFisicaId}
                                onChange={(e) => onChange('actividadFisicaId', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                            >
                                <option value="">Seleccionar actividad</option>
                                {actividades.map((actividad) => (
                                    <option key={actividad.id} value={actividad.id}>
                                        {actividad.nombre}
                                    </option>
                                ))}
                            </select>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Instructor *
                        </label>
                        <input
                            type="text"
                            value={formData.instructor}
                            onChange={(e) => onChange('instructor', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Nombre del instructor"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Día de la Semana *
                        </label>
                        <select
                            value={formData.diaSemana}
                            onChange={(e) => onChange('diaSemana', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        >
                            <option value="">Seleccionar día</option>
                            {Object.entries(DiaSemana).map(([key, value]) => (
                                <option key={key} value={value}>
                                    {value.charAt(0) + value.slice(1).toLowerCase()}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Estado de la Clase *
                        </label>
                        <select
                            value={formData.estadoClase}
                            onChange={(e) => onChange('estadoClase', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        >
                            <option value="">Seleccionar estado</option>
                            {Object.entries(EstadoClaseEnum).map(([key, value]) => (
                                <option key={key} value={value}>
                                    {value.charAt(0) + value.slice(1).toLowerCase()}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Hora Inicio *
                            </label>
                            <input
                                type="time"
                                value={formData.horaInicio}
                                onChange={(e) => onChange('horaInicio', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Hora Final *
                            </label>
                            <input
                                type="time"
                                value={formData.horaFinal}
                                onChange={(e) => onChange('horaFinal', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Cupo Máximo *
                        </label>
                        <input
                            type="number"
                            min="1"
                            value={formData.cupoMaximo}
                            onChange={(e) => onChange('cupoMaximo', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Número de cupos"
                            required
                        />
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-gray-200">
                        <button
                            onClick={onClose}
                            className="flex-1 py-2 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                        >
                            Cancelar
                        </button>
                        <button
                            onClick={onSubmit}
                            disabled={loadingActividades}
                            className={`flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium ${
                                loadingActividades ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                        >
                            {isEdit ? 'Actualizar' : 'Crear Clase'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClassFormModal;
