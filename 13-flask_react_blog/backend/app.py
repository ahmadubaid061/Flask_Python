from flask import Flask
from flask_cors import CORS
from config import Config
from extensions import db
from models import Post
from routes.blog_routes import blog_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Enable CORS for React frontend (localhost:5173 or localhost:3000)
    CORS(app)

    # Initialize extensions
    db.init_app(app)

    # Register Blueprints
    app.register_blueprint(blog_bp)

    # Create SQLite database tables & seed initial data
    with app.app_context():
        db.create_all()
        if Post.query.count() == 0:
            p1 = Post(
                title="Connecting React Frontend to Flask REST API",
                author="Alex Rivers",
                category="Full Stack",
                excerpt="Learn how to bridge React hooks with Flask REST endpoints, handle CORS, and structure clean API requests.",
                content="Building full-stack web applications with React on the front-end and Python Flask on the back-end is a powerful architecture pattern.\n\nFlask serves as a lightweight JSON API using SQLAlchemy to query SQLite, while React handles rendering dynamic views using standard fetch() or Axios requests.",
                created_at="2026-03-22"
            )
            p2 = Post(
                title="Mastering SQLAlchemy ORM with SQLite",
                author="Sarah Jenkins",
                category="Database",
                excerpt="Discover how SQLAlchemy simplifies SQL operations in Flask with database models, sessions, and CRUD operations.",
                content="SQLAlchemy is the premier Object Relational Mapper for Python developers.\n\nInstead of writing raw SQL strings like 'SELECT * FROM posts', SQLAlchemy allows you to define Python classes representing database tables and manipulate records using clean object methods.",
                created_at="2026-03-24"
            )
            db.session.add_all([p1, p2])
            db.session.commit()

    return app

app = create_app()

if __name__ == '__main__':
    app.run(debug=True, port=5000)
