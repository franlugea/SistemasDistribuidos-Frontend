import React, { useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import Header from '../Component/Layout/Header';
import AdminClassCard from '../Component/Admin/AdminClassCard';
import ClassFormModal from '../Component/Admin/ClassFormModal';
import EditClassModal from '../Component/Admin/EditClassModal';
import StudentsModal from '../Component/Admin/StudentsModal';
import { useClasses } from '../hooks/useClasses';
import type {ClaseDto, ClassFormData, EditClassFormData, CrearClaseDto, EditarClaseDto} from '../types/Clases.ts';
import * as api from '../services/api';

interface AdminDashboardProps {
    onToggleView: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onToggleView }) => {
    const { getAccessTokenSilently } = useAuth0();
    const { classes, loading, error, refetch } = useClasses();
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showStudentsModal, setShowStudentsModal] = useState(false);
    const [selectedClass, setSelectedClass] = useState<ClaseDto | null>(null);

    const [createFormData, setCreateFormData] = useState<ClassFormData>({
        cupoMaximo: '',
        instructor: '',
        diaSemana: '',
        estadoClase: 'ACTIVA',
        horaInicio: '',
        horaFinal: '',
        actividadFisicaId: ''
    });

    const [editFormData, setEditFormData] = useState<EditClassFormData>({
        cupoMaximo: '',
        instructor: '',
        diaSemana: '',
        estadoClase: '',
        horaInicio: '',
        horaFinal: ''
    });

    const resetCreateForm = () => {
        setCreateFormData({
            cupoMaximo: '',
            instructor: '',
            diaSemana: '',
            estadoClase: 'ACTIVA',
            horaInicio: '',
            horaFinal: '',
            actividadFisicaId: ''
        });
    };

    const resetEditForm = () => {
        setEditFormData({
            cupoMaximo: '',
            instructor: '',
            diaSemana: '',
            estadoClase: '',
            horaInicio: '',
            horaFinal: ''
        });
        setSelectedClass(null);
    };

    const handleCreateFormChange = (field: keyof ClassFormData, value: string) => {
        setCreateFormData({ ...createFormData, [field]: value });
    };

    const handleEditFormChange = (field: keyof EditClassFormData, value: string) => {
        setEditFormData({ ...editFormData, [field]: value });
    };

    const handleCreateClass = async () => {
        if (!createFormData.cupoMaximo || !createFormData.instructor || !createFormData.diaSemana ||
            !createFormData.estadoClase || !createFormData.horaInicio || !createFormData.horaFinal ||
            !createFormData.actividadFisicaId) {
            alert('Por favor completa todos los campos obligatorios');
            return;
        }

        const crearClaseDto: CrearClaseDto = {
            cupoMaximo: parseInt(createFormData.cupoMaximo),
            instructor: createFormData.instructor,
            diaSemana: createFormData.diaSemana,
            estadoClase: createFormData.estadoClase,
            horaInicio: createFormData.horaInicio,
            horaFinal: createFormData.horaFinal,
            actividadFisicaId: parseInt(createFormData.actividadFisicaId)
        };

        try {
            await api.createClase(crearClaseDto, getAccessTokenSilently);
            alert('Clase creada exitosamente');
            setShowCreateModal(false);
            resetCreateForm();
            refetch();
        } catch (error) {
            alert('Error al crear la clase. Verifica que todos los datos sean correctos.');
            console.error(error);
        }
    };

    const openEditModal = (classItem: ClaseDto) => {
        setSelectedClass(classItem);
        setEditFormData({
            cupoMaximo: classItem.cupoMaximo.toString(),
            instructor: classItem.instructor,
            diaSemana: classItem.diaSemana,
            estadoClase: classItem.estadoClase,
            horaInicio: classItem.horaInicio,
            horaFinal: classItem.horaFinal
        });
        setShowEditModal(true);
    };

    const handleUpdateClass = async () => {
        if (!selectedClass) return;

        if (!editFormData.cupoMaximo || !editFormData.instructor || !editFormData.diaSemana ||
            !editFormData.estadoClase || !editFormData.horaInicio || !editFormData.horaFinal) {
            alert('Por favor completa todos los campos obligatorios');
            return;
        }

        const cuposOcupados = selectedClass.cupoMaximo - selectedClass.cupoDisponible;
        const nuevoCupoMaximo = parseInt(editFormData.cupoMaximo);

        // Validación: el cupo máximo no puede ser menor a los inscritos
        if (nuevoCupoMaximo < cuposOcupados) {
            alert(`El cupo máximo no puede ser menor a ${cuposOcupados} (usuarios ya inscritos)`);
            return;
        }

        const editarClaseDto: EditarClaseDto = {
            cupoMaximo: nuevoCupoMaximo,
            instructor: editFormData.instructor,
            diaSemana: editFormData.diaSemana,
            horaInicio: editFormData.horaInicio,
            horaFinal: editFormData.horaFinal,
            estadoClase: editFormData.estadoClase
        };

        try {
            await api.updateClase(selectedClass.id, editarClaseDto, getAccessTokenSilently);
            alert('Clase actualizada exitosamente');
            setShowEditModal(false);
            resetEditForm();
            refetch();
        } catch (error) {
            alert('Error al actualizar la clase');
            console.error(error);
        }
    };

    const handleDeleteClass = async (classId: number) => {
        if (!window.confirm('¿Estás seguro de eliminar esta clase? Esta acción no se puede deshacer.')) {
            return;
        }

        try {
            await api.deleteClase(classId, getAccessTokenSilently);
            alert('Clase eliminada exitosamente');
            refetch();
        } catch (error) {
            alert('Error al eliminar la clase');
            console.error(error);
        }
    };

    const openStudentsModal = (classItem: ClaseDto) => {
        setSelectedClass(classItem);
        setShowStudentsModal(true);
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
                        onClick={refetch}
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
            <Header
                isAdmin={true}
                onToggleView={onToggleView}
                onCreateClass={() => setShowCreateModal(true)}
            />

            <main className="max-w-7xl mx-auto px-4 py-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {classes.map((classItem) => (
                        <AdminClassCard
                            key={classItem.id}
                            classItem={classItem}
                            onViewStudents={openStudentsModal}
                            onEdit={openEditModal}
                            onDelete={handleDeleteClass}
                        />
                    ))}
                </div>

                {classes.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">No hay clases disponibles</p>
                        <button
                            onClick={() => setShowCreateModal(true)}
                            className="mt-4 py-2 px-6 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Crear Primera Clase
                        </button>
                    </div>
                )}
            </main>

            {showCreateModal && (
                <ClassFormModal
                    formData={createFormData}
                    isEdit={false}
                    onSubmit={handleCreateClass}
                    onClose={() => {
                        setShowCreateModal(false);
                        resetCreateForm();
                    }}
                    onChange={handleCreateFormChange}
                />
            )}

            {showEditModal && selectedClass && (
                <EditClassModal
                    formData={editFormData}
                    actividadNombre={selectedClass.actividadFisica.nombre}
                    cuposOcupados={selectedClass.cupoMaximo - selectedClass.cupoDisponible}
                    onSubmit={handleUpdateClass}
                    onClose={() => {
                        setShowEditModal(false);
                        resetEditForm();
                    }}
                    onChange={handleEditFormChange}
                />
            )}

            {showStudentsModal && selectedClass && (
                <StudentsModal
                    classItem={selectedClass}
                    onClose={() => setShowStudentsModal(false)}
                />
            )}
        </div>
    );
};

export default AdminDashboard;