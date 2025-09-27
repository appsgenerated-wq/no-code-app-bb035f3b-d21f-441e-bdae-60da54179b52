# FoodieFinder - A Manifest-Powered Food App

This is a full-stack food and restaurant management application built entirely with React and Manifest. It allows restaurant owners to sign up, add their restaurants, and manage menu items.

## Features

- **User Authentication**: Secure user sign-up and login for restaurant owners.
- **Restaurant Management**: Authenticated owners can create, update, and delete their own restaurants.
- **Menu Management**: Owners can add, update, and remove menu items for their restaurants.
- **Public Listings**: All restaurants and menus are publicly viewable.
- **Role-Based Access Control**: Implemented using Manifest policies to ensure data security and ownership.
- **Auto-Generated Admin Panel**: A complete admin interface is available at `/admin` for easy data management.

## Tech Stack

- **Backend**: Manifest (handling database, API, authentication, file storage, and business logic).
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **SDK**: `@mnfst/sdk` for all frontend-backend communication.

## Getting Started

### Prerequisites

- Node.js and npm
- A running Manifest backend instance.

### Running the Frontend

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Set up environment variables**:
    Create a `.env.local` file in the root directory and add your Manifest backend URL:
    ```
    VITE_BACKEND_URL=https://your-manifest-backend-url.vercel.app
    ```

3.  **Start the development server**:
    ```bash
    npm run dev
    ```

    The application will be available at `http://localhost:5173`.

## Demo Credentials

- **Role**: Restaurant Owner
- **Email**: `owner@foodie.com`
- **Password**: `password`

## Admin Panel

Access the powerful auto-generated admin panel to manage all data, users, and files.

- **URL**: `${BACKEND_URL}/admin`
- **Admin Email**: `admin@manifest.build`
- **Admin Password**: `admin`
