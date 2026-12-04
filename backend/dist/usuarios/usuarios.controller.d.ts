import { UsuariosService } from './usuarios.service.js';
import { CreateUsuarioDto } from './dto/create-usuario.dto.js';
import { UpdateUsuarioDto } from './dto/update-usuario.dto.js';
import { Usuario } from './entities/usuario.entity.js';
export declare class UsuariosController {
    private readonly usuariosService;
    constructor(usuariosService: UsuariosService);
    findAll(): Promise<Usuario[]>;
    findOne(id: string): Promise<Usuario>;
    create(createUsuarioDto: CreateUsuarioDto): Promise<{
        id: number;
        nombre: string;
        correo: string;
        nivelContrasena: string;
    }>;
    update(id: string, updateUsuarioDto: UpdateUsuarioDto): Promise<Usuario>;
    remove(id: string): Promise<object>;
}
