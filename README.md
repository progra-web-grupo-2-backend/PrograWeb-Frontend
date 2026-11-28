# PrograWeb-Frontend · Trabajos de Fin de Carrera (Grupo 2)

Aplicación web en React + Vite. Todos los datos se obtienen de la API REST.

- **Frontend desplegado:** https://progra-web-frontend.vercel.app
- **API desplegada:** https://progra-web-backend.vercel.app
- **Repositorio de la API:** https://github.com/progra-web-grupo-2-backend/PrograWeb-Backend

### Ejecutar en local
```bash
npm install
npm run dev   # http://localhost:5173 (con la API corriendo en http://localhost:3000)
```
En producción se define `VITE_API_URL` con la URL de la API (sin `/api`).

## Cuentas de prueba (contraseña: `Tfc2026!`)

| Correo | Rol | Estado |
| --- | --- | --- |
| rquispe@aloe.ulima.edu.pe | Estudiante | Activo |
| drojas@aloe.ulima.edu.pe | Estudiante | Activo |
| bpalomino@aloe.ulima.edu.pe | Estudiante | Sin verificar |
| jtapia@aloe.ulima.edu.pe | Estudiante | Bloqueado |
| mquispe@ulima.edu.pe | Asesor | Activo |
| achavez@ulima.edu.pe | Asesor | Pendiente de validación |
| cvelasquez@ulima.edu.pe | Administrador | Activo |

Invitación de coordinación vigente: `/registro/coordinador?invitacion=INV-7K2P-94QX`
(correo lmorales@ulima.edu.pe).

## Cómo usan la HU-1 las demás historias

```jsx
import { useAuth } from '../hu1-cuenta/context/AuthContext.jsx';
import PageLayout from '../shared/components/PageLayout.jsx';
import { useToast } from '../shared/components/ToastProvider.jsx';

const { usuario } = useAuth();          // { id, rol, nombres, apellidos, correo, … }
<PageLayout headerSlot={<MiChip />}>…</PageLayout>
```

Rutas protegidas: se agregan dentro del grupo de su rol en `AppRouter.jsx`.
