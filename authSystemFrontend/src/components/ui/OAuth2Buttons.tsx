import React from 'react'
import { Button } from './button'
import { Github } from 'lucide-react'
import { NavLink } from 'react-router'

function OAuth2Buttons() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
          <NavLink to={`${import.meta.env.VITE_BASE_URL|| "http://localhost:8081"}/oauth2/authorization/google`}>
            <Button type="button" variant="outline" className="h-10 w-full">
            <svg viewBox="0 0 48 48" className="size-4" aria-hidden="true">
              <path
                fill="#FFC107"
                d="M43.61 20.08H42V20H24v8h11.3C33.65 32.66 29.19 36 24 36c-6.63 0-12-5.37-12-12s5.37-12 12-12c3.06 0 5.84 1.15 7.95 3.05l5.66-5.66C34.05 6.05 29.27 4 24 4 12.95 4 4 12.95 4 24s8.95 20 20 20 20-8.95 20-20c0-1.34-.14-2.65-.39-3.92z"
              />
              <path
                fill="#FF3D00"
                d="M6.31 14.69l6.57 4.82C14.66 15.11 18.95 12 24 12c3.06 0 5.84 1.15 7.95 3.05l5.66-5.66C34.05 6.05 29.27 4 24 4 16.32 4 9.66 8.34 6.31 14.69z"
              />
              <path
                fill="#4CAF50"
                d="M24 44c5.18 0 9.9-1.98 13.47-5.2l-6.22-5.26C29.2 34.98 26.71 36 24 36c-5.17 0-9.62-3.32-11.22-7.94l-6.52 5.02C9.57 39.56 16.27 44 24 44z"
              />
              <path
                fill="#1976D2"
                d="M43.61 20.08H42V20H24v8h11.3c-.78 2.29-2.25 4.24-4.07 5.54l.01-.01 6.22 5.26C37.02 39.2 44 34 44 24c0-1.34-.14-2.65-.39-3.92z"
              />
            </svg>
            Continue with Google
          </Button>
          </NavLink>
          <NavLink to={`${import.meta.env.VITE_BASE_URL|| "http://localhost:8081"}/oauth2/authorization/github`}>
            <Button type="button" variant="outline" className="h-10 w-full">
            <Github className="size-4" />
            Continue with GitHub
          </Button>
          </NavLink>
        </div>
  )
}

export default OAuth2Buttons
