## 🔐 RBAC Design Approach

This backend uses a **permission-based Role-Based Access Control (RBAC)** system instead of hard-coded role checks.

### Design
- **User** → assigned **one Role**
- **Role** → contains **multiple Permissions**
- **Permission** → represents a single allowed action

### Example Permissions
- `dashboard.view`
- `user.view`
- `user.create`
- `role.view`
- `settings.view`

This design allows:
- Easy permission changes without code changes
- Flexible role management
- Scalability for large applications

---

## 📡 API Structure

### Authentication APIs
| Method | Endpoint | Description |
|------|---------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login user and return JWT |

---

### User APIs
| Method | Endpoint | Permission Required |
|------|---------|---------------------|
| GET | /api/users | `user.view` |

---

### Role APIs
| Method | Endpoint | Permission Required |
|------|---------|---------------------|
| GET | /api/roles | `role.view` |
| POST | /api/roles | `role.create` |

---

### Permission APIs
| Method | Endpoint | Access |
|------|---------|--------|
| GET | /api/permissions | Authenticated users |

---

## 🛡️ Permission Handling Logic

### Authentication Middleware
- Verifies JWT token
- Attaches authenticated user ID to request

### Authorization Middleware
- Fetches user → role → permissions from database
- Checks if required permission exists
- Returns **403 Forbidden** if permission is missing

### Example Usage
```js
router.get(
  "/users",
  auth,
  checkPermission("user.view"),
  getUsers
);
