export type Permission = 
  | 'CAN_MANAGE_BOOKS' 
  | 'CAN_MANAGE_MEMBERS' 
  | 'CAN_MANAGE_ISSUES' 
  | 'CAN_APPROVE_REQUESTS' 
  | 'CAN_MANAGE_PAYMENTS'
  | 'ALL_ACCESS';

export const getPermissionsByDesignation = (designation: string, role: string): Permission[] => {
  if (role === 'admin') return ['ALL_ACCESS'];

  switch (designation) {
    case 'Cataloguer':
      return ['CAN_MANAGE_BOOKS'];
    
    case 'Circulation Officer':
      return [
        'CAN_MANAGE_MEMBERS', 
        'CAN_MANAGE_ISSUES', 
        'CAN_APPROVE_REQUESTS'
      ];
    
    case 'Accountant':
      return ['CAN_MANAGE_PAYMENTS'];
    
    default:
      return []; // General Staff has no special action permissions
  }
};

export const hasPermission = (
  userPermissions: Permission[], 
  requiredPermission: Permission
): boolean => {
  if (userPermissions.includes('ALL_ACCESS')) return true;
  return userPermissions.includes(requiredPermission);
};
