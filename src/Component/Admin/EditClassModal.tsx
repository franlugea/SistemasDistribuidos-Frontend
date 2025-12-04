import React from 'react';
import { X, AlertCircle } from 'lucide-react';
import {type EditClassFormData, DiaSemana, EstadoClaseEnum } from '../../types/Clases.ts';

interface EditClassModalProps {
    formData: EditClassFormData;
    actividadNombre: string;
    cuposOcupados: number; // Nuevo prop
    onSubmit: () => void;
    onClose: () => void;
    onChange: (field: keyof EditClassFormData, value: string) => void;
}

const EditClassModal: React.FC<EditClassModalProps> = ({
                                                           formData,
                                                           actividadNombre,
                                                           cuposOcupados,
                                                           onSubmit,
                                                           onClose,
                                                           onChange
                                                       }) => {
    const cupoMaximoNumero = parseInt(formData.cupoMaximo) || 0;
    const isCupoInvalido = cupoMaximoNumero < cuposOcupados;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-800">Editar Clase</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="space-y-4">
                    {/* Actividad Física (solo lectura) */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Actividad Física
                        </label>
                        <input
                            type="text"
                            value={actividadNombre}
                            disabled
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            La actividad física no se puede modificar
                        </p>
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
                            min={cuposOcupados}
                            value={formData.cupoMaximo}
                            onChange={(e) => onChange('cupoMaximo', e.target.value)}
                            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                isCupoInvalido ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="Número de cupos"
                            required
                        />
                        <p className="text-xs text-gray-600 mt-1">
                            Usuarios inscritos actualmente: <span className="font-semibold">{cuposOcupados}</span>
                        </p>
                        {isCupoInvalido && (
                            <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-lg flex items-start">
                                <AlertCircle className="w-4 h-4 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                                <p className="text-xs text-red-800">
                                    El cupo máximo no puede ser menor a {cuposOcupados} (usuarios ya inscritos)
                                </p>
                            </div>
                        )}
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
                            disabled={isCupoInvalido}
                            className={`flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium ${
                                isCupoInvalido ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                        >
                            Actualizar Clase
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditClassModal;