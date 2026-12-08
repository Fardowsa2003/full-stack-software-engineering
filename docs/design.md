# Design Document

## 1. User Stories
1. As a visitor, I can sign up and log in so that I can join the platform.
2. As a user, I can browse and search communities by name so that I can find ones I care about.
3. As a user, I can create a community so that I can gather people around a topic.
4. As a user, I can join or leave a community so that I control what I see.
5. As a member, I can post inside a community so that I can share with others.
6. As a member, I can comment on posts so that I can join the discussion.
7. As a moderator, I can remove posts and members so that the space stays healthy.
8. As an admin, I can suspend users or communities so that the platform stays safe.

## 2. Roles
**Platform level:** `user` (default), `admin` (manage any user or community).
**Community level:** `member` (post, comment), `moderator` (remove content, ban members), `owner` (everything, plus delete the community and assign moderators).

## 3. Entities
| Entity | Fields |
|---|---|
| User | id, username, email, passwordHash, role, createdAt |
| Community | id, name, description, type (public/private), createdAt |
| Membership | id, userId, communityId, role (member/moderator/owner), joinedAt |
| Post | id, communityId, authorId, title, body, createdAt |
| Comment | id, postId, authorId, body, createdAt |

## 4. API
| Method | Path | Description | Auth | Success / Errors |
|---|---|---|---|---|
| POST | /api/auth/register | Sign up | Public | 201 / 400 |
| POST | /api/auth/login | Log in | Public | 200 / 401 |
| GET | /api/communities | List communities, optional `?search=` | Public | 200 |
| GET | /api/communities/:id | Get one community | Public | 200 / 404 |
| POST | /api/communities | Create a community | User | 201 / 400 |
| POST | /api/communities/:id/join | Join a community | User | 201 / 404 |
| DELETE | /api/communities/:id/join | Leave a community | Member | 204 / 404 |
| GET | /api/communities/:id/posts | List posts | Public | 200 / 404 |
| POST | /api/communities/:id/posts | Create a post | Member | 201 / 403 |
| DELETE | /api/posts/:id | Remove a post | Moderator | 204 / 403 / 404 |
| GET | /api/posts/:id/comments | List comments | Public | 200 / 404 |
| POST | /api/posts/:id/comments | Add a comment | Member | 201 / 403 |
| PATCH | /api/communities/:id/suspend | Suspend a community | Admin | 200 / 403 |