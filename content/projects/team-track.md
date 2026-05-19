# Team Track - Mini Issue Tracking System 📋

**Team Track** is a full-stack issue tracking application inspired by Jira. It helps teams organize projects, plan sprints, and track tasks through a structured workflow.

The project focuses on backend API design, role-based access, hierarchical data modeling, and collaborative task management.

---

## 📌 Project Snapshot

| Area | Details |
| --- | --- |
| Type | Full-stack project management app |
| Focus | Teams, projects, sprints, tasks, RBAC |
| Backend | Node.js, Express.js, MongoDB |
| Auth | JWT authentication, role-based permissions |
| Frontend | React.js, Tailwind CSS |
| GitHub | https://github.com/mayhemking007/TeamTrack |

---

## Architecture

```text
React Frontend
  -> Express REST API
  -> JWT Auth + RBAC Middleware
  -> Team / Project / Sprint / Task Controllers
  -> MongoDB

Domain model:
Team
  -> Project
     -> Sprint
        -> Task
           -> assignee, status, comments, updates
```

---

## 🧱 Core Model

```text
Team
  -> Project
     -> Sprint
        -> Task
           -> Assignee
           -> Status
           -> Comments
```

This hierarchy keeps work organized across teams while supporting sprint planning, task assignment, comments, and status tracking.

---

## ⚙️ Key Features

- Team, project, sprint, and task management
- JWT-based authentication
- Role-based access control for team resources
- Task assignment, status updates, and comments
- Paginated and filtered task APIs
- MongoDB schemas for hierarchical project data

---

## 🔄 Application Flow

1. A user signs in and joins or creates a team.
2. The team creates projects and organizes work into sprints.
3. Tasks are assigned, updated, filtered, and tracked by status.
4. Role-based permissions control who can manage team and project resources.

---

## ✅ Summary

Team Track demonstrates full-stack backend engineering for a collaborative project management system, including authentication, authorization, REST API design, pagination, filtering, and nested data modeling.
