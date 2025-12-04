import React from 'react';
import { Plus, LogOut } from 'lucide-react';
import { useAuth0 } from '@auth0/auth0-react';

interface HeaderProps {
    isAdmin: boolean;
    onToggleView: () => void;
    onCreateClass?: () => void;
}

const Header: React.FC<HeaderProps> = ({ isAdmin, onToggleView, onCreateClass }) => {
    const { user, logout } = useAuth0();

    const roles = user?.[import.meta.env.VITE_CLAIM_ROLE] || [];
    const isUserAdmin = roles.includes("ADMIN");

    return (
        <header className="bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            {isAdmin ? 'Panel de Administración' : 'Clases Disponibles'}
                        </h1>
                        <p className="text-sm text-gray-600 mt-1">
                            Bienvenido, {user?.name || user?.email}
                        </p>
                    </div>
                    <div className="flex gap-3">
                        {isUserAdmin &&(
                            <button
                                onClick={onToggleView}
                                className="py-2 px-4 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                            >
                                {isAdmin ? 'Ver como Usuario' : 'Ver como Admin'}
                            </button>
                        )}
                        {isAdmin && onCreateClass && (
                            <button
                                onClick={onCreateClass}
                                className="flex items-center py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                <Plus className="w-5 h-5 mr-2" />
                                Crear Clase
                            </button>
                        )}
                        <button
                            onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
                            className="flex items-center py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                        >
                            <LogOut className="w-5 h-5 mr-2" />
                            Salir
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;