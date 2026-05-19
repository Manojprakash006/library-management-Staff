
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import { getPermissionsByDesignation, hasPermission } from '../utils/permissions';
import type { Permission } from '../utils/permissions';

export const usePermissions = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { profile } = useSelector((state: RootState) => state.myProfile);

  // Use profile designation if available, fallback to user object
  const designation = profile?.designation || user?.designation || 'Staff';
  const role = profile?.role || user?.role || 'staff';

  const permissions = getPermissionsByDesignation(designation, role);

  const checkPermission = (requiredPermission: Permission) => {
    return hasPermission(permissions, requiredPermission);
  };

  return {
    permissions,
    checkPermission,
    designation,
    isAdmin: role === 'admin'
  };
};
