import { io, Socket } from 'socket.io-client';

class SocketService {
  private socket: Socket | null = null;
  private readonly gatewayUrl = import.meta.env.VITE_PUBLIC_API_URL || 'http://localhost:3000';

  connect() {
    const token = localStorage.getItem('staffToken');
    if (!token) return;

    if (this.socket?.connected) return;

    const baseUrl = this.gatewayUrl.endsWith('/') ? this.gatewayUrl : `${this.gatewayUrl}/`;
    const url = `${baseUrl}notifications`;
    this.socket = io(url, {
      path: '/library/members/socket.io',
      auth: {
        token: token,
      },
      transports: ['polling', 'websocket'],
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 2000,
      timeout: 20000,
    });

    this.socket.on('connect', () => {
    });

    this.socket.on('connect_error', () => {
    });

    this.socket.on('disconnect', () => {
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  on(event: string, callback: (data: any) => void) {
    if (!this.socket) this.connect();
    this.socket?.on(event, callback);
  }

  off(event: string) {
    this.socket?.off(event);
  }

  emit(event: string, data: any) {
    if (!this.socket) this.connect();
    this.socket?.emit(event, data);
  }
}

export const socketService = new SocketService();
