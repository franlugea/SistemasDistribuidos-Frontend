import React from 'react';
import { Calendar, Clock, User, Users } from 'lucide-react';
import type {ClaseDto} from '../../types/Clases.ts';

interface UserClassCardProps {
    classItem: ClaseDto;
    onEnroll: (classId: number) => void;
}

const UserClassCard: React.FC<UserClassCardProps> = ({ classItem, onEnroll }) => {
    const cuposOcupados = classItem.cupoMaximo - classItem.cupoDisponible;
    const isClassFull = classItem.cupoDisponible === 0;
    const isCancelled = classItem.estadoClase === 'CANCELADA';

    return (
        <div className={`bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow ${
            isCancelled ? 'border-2 border-red-300' : ''
        }`}>
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-gray-800">
                    {classItem.actividadFisica.nombre}
                </h3>
                {isCancelled && (
                    <span className="text-xs px-2 py-1 rounded-full font-semibold bg-red-100 text-red-800">
            CANCELADA
          </span>
                )}
            </div>

            <div className="space-y-2 mb-4">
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
                    <span>{classItem.instructor}</span>
                </div>
                <div className="flex items-center text-gray-600">
                    <Users className="w-4 h-4 mr-2" />
                    <span className={isClassFull ? 'text-red-600 font-semibold' : ''}>
            {cuposOcupados}/{classItem.cupoMaximo} cupos
          </span>
                </div>
            </div>

            <button
                onClick={() => onEnroll(classItem.id)}
                disabled={isClassFull}
                className={`w-full py-2 px-4 rounded-lg font-semibold transition-colors ${
                    isClassFull
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
            >
                {isClassFull ? 'Clase Llena' : 'Inscribirse'}
            </button>
        </div>
    );
};

export default UserClassCard;