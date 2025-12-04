import React from 'react';
import { Calendar, Clock, User, Users, Edit, Trash2 } from 'lucide-react';
import type {ClaseDto} from '../../types/Clases.ts';

interface AdminClassCardProps {
    classItem: ClaseDto;
    onViewStudents: (classItem: ClaseDto) => void;
    onEdit: (classItem: ClaseDto) => void;
    onDelete: (classId: number) => void;
}

const AdminClassCard: React.FC<AdminClassCardProps> = ({
                                                           classItem,
                                                           onViewStudents,
                                                           onEdit,
                                                           onDelete
                                                       }) => {
    const cuposOcupados = classItem.cupoMaximo - classItem.cupoDisponible;

    const getEstadoColor = (estado: string) => {
        switch (estado) {
            case 'ACTIVA':
                return 'bg-green-100 text-green-800';
            case 'INACTIVA':
                return 'bg-gray-100 text-gray-800';
            case 'CANCELADA':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-gray-800">
                    {classItem.actividadFisica.nombre}
                </h3>
                <span className={`text-xs px-2 py-1 rounded-full font-semibold ${getEstadoColor(classItem.estadoClase)}`}>
          {classItem.estadoClase}
        </span>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
                <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{classItem.diaSemana}</span>
                </div>
                <div className="flex items-center text-gray-600">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>{classItem.horaInicio} - {classItem.horaFinal}</span>
                </div>
                <div className="flex items-center text-gray-600">
                    <User className="w-4 h-4 mr-2" />
                    <span className="truncate">{classItem.instructor}</span>
                </div>
                <div className="flex items-center text-gray-600">
                    <Users className="w-4 h-4 mr-2" />
                    <span>{cuposOcupados}/{classItem.cupoMaximo}</span>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
                <button
                    onClick={() => onViewStudents(classItem)}
                    className="py-2 px-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center text-xs"
                    title="Ver inscriptos"
                >
                    <Users className="w-4 h-4" />
                </button>
                <button
                    onClick={() => onEdit(classItem)}
                    className="py-2 px-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors flex items-center justify-center text-xs"
                    title="Editar clase"
                >
                    <Edit className="w-4 h-4" />
                </button>
                <button
                    onClick={() => onDelete(classItem.id)}
                    className="py-2 px-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center text-xs"
                    title="Eliminar clase"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

export default AdminClassCard;