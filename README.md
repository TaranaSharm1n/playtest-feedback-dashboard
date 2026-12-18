# Playtest Feedback Dashboard

## Problem 

Game-development teams utilize collection of plyatest feedback through surveys, spreadsheets, and informal notes. When games begin to have multiple playtest sessions, it becomes difficult to identify recurring problems, compare feedback between sessions, and track whether those problems have been addressed. 

## Target User 

This dashboard is designed for student and independent game development teams this person creates playtest sessions, import or enters feedback, review the results, and manages the issues identified through testing. 

## MVP

The application will allow a user to:
- Create and describe multiple game projects
- Create multiple dated playtest sessions for each project
- Record notes and summaries for each session
- Enter feedback manually or import it from a CSV file 
- Validate and store feedback in an sql database 
- view ratings, recurring tags, and common problems
- Create issues based on collected feedback
- assign categories, severity, priority, and status to issues
- Filter issues by session, date, catagory, severity, priority, and status 
  
  
## First development Milestone

A user can create a game project by entering its name, description and optional genre. The project is saved in a database, appears on the project page, and remains available after the browser is refreshed. 


## Not included in the first MVP

- Multiple team members editing the same project
- Team invitations, roles, or permissions
- Issue Assignments
- Built-in survey creation 
- AI generatedf summaries or automatic feedback analysis
- Jira, trello, or linear integrations
- Real-time notifications
- File uploads (other than CSV files)