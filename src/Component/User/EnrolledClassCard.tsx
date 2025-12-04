import React from 'react';
import { Calendar, Clock, User, Users, X } from 'lucide-react';
import type {ClaseDto} from '../../types/Clases.ts';

interface EnrolledClassCardProps {
    classItem: ClaseDto;
    onCancelEnrollment: (classId: number) => void;
}

const EnrolledClassCard: React.FC<EnrolledClassCardProps> = ({ classItem, onCancelEnrollment }) => {
    const cuposOcupados = classItem.cupoMaximo - classItem.cupoDisponible;
    const isCancelled = classItem.estadoClase === 'CANCELADA';

    return (
        <div className={`bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow ${
            isCancelled ? 'border-2 border-red-300' : 'border-2 border-green-200'
        }`}>
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-gray-800">
                    {classItem.actividadFisica.nombre}
                </h3>
                <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                    isCancelled
                        ? 'bg-red-100 text-red-800'
                        : 'bg-green-100 text-green-800'
                }`}>
          {isCancelled ? 'CANCELADA' : 'Inscripto'}
        </span>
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
                    <span>{cuposOcupados}/{classItem.cupoMaximo} cupos</span>
                </div>
            </div>

            <button
                onClick={() => onCancelEnrollment(classItem.id)}
                className="w-full py-2 px-4 rounded-lg font-semibold transition-colors bg-red-600 text-white hover:bg-red-700 flex items-center justify-center"
            >
                <X className="w-4 h-4 mr-2" />
                Cancelar Inscripción
            </button>
        </div>
    );
};

export default EnrolledClassCard;