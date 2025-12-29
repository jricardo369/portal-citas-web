import { Paciente } from './paciente';
import { Usuario } from './usuario';

export class Cita {
    comentario: string;
    fecha: string;
    idCita: number;
    hora: string;
    tipo: string;
    paciente: Paciente;
    usuario: Usuario;
}