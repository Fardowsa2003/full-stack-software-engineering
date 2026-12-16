# Community Core - Design

## User Stories
- As a resident, I want to join my estate's community, so that I can see what my neighbours are sharing.
- As a resident, I want to search for communities by name, so that I can quickly find mine.
- As a resident, I want to create a community for my estate, school or cooperative, so that people can gather in one place.
- As a resident, I want to post a notice or a request for help, so that my neighbours can see it.
- As a resident, I want to comment on a post, so that I can reply or offer help.
- As a resident, I want to add my bio, location and skills to my profile, so that neighbours know how I can help.
- As a community moderator, I want to remove inappropriate posts, so that the community stays safe.
- As an admin, I want to suspend a user or a community, so that the platform stays trustworthy.

## Roles
| Level | Role | Can do |
|---|---|---|
| Platform | user | Sign up, log in, edit own profile, create communities, join communities |
| Platform | admin | Everything a user can do, plus suspend any user or community |
| Community | member | View the community, post, comment, leave the community |
| Community | moderator | Everything a member can do, plus remove posts and comments |
| Community | owner | Everything a moderator can do, plus edit or delete the community and assign moderators |

## Entities

### User
- id, email, passwordHash, displayName, role (user | admin), profile { bio, location, skills[] }, createdAt

### Community
- id, name, description, type (estate | school | cooperative | other), createdAt

### Membership
- id, userId, communityId, role (member | moderator | owner), joinedAt

### Post
- id, communityId, authorId, title, body, createdAt

### Comment
- id, postId, authorId, body, createdAt

## API
| Method | URL | Purpose | Who can call it |
|---|---|---|---|
| POST | /api/auth/register | Create an account | Anyone |
| POST | /api/auth/login | Log in and get a token | Anyone |
| GET | /api/users/me | Get my profile | Logged-in user |
| PATCH | /api/users/me | Update my profile | Logged-in user |
| GET | /api/communities | List communities, optional ?search= matching names | Anyone |
| GET | /api/communities/:id | Get one community