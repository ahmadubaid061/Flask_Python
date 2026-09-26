from flask import Blueprint, request, jsonify
from extensions import db
from models import Post

blog_bp = Blueprint('blog_bp', __name__, url_prefix='/api/posts')

# GET ALL POSTS
@blog_bp.route('', methods=['GET'])
def get_posts():
    posts = Post.query.order_by(Post.id.desc()).all()
    return jsonify([post.to_dict() for post in posts]), 200

# GET SINGLE POST BY ID
@blog_bp.route('/<int:id>', methods=['GET'])
def get_post(id):
    post = Post.query.get_or_404(id)
    return jsonify(post.to_dict()), 200

# CREATE POST
@blog_bp.route('', methods=['POST'])
def create_post():
    data = request.get_json()
    new_post = Post(
        title=data.get('title'),
        author=data.get('author', 'Anonymous'),
        category=data.get('category', 'General'),
        excerpt=data.get('excerpt', ''),
        content=data.get('content', ''),
        created_at=data.get('created_at', '2026-03-26')
    )
    db.session.add(new_post)
    db.session.commit()
    return jsonify(new_post.to_dict()), 201

# UPDATE POST
@blog_bp.route('/<int:id>', methods=['PUT'])
def update_post(id):
    post = Post.query.get_or_404(id)
    data = request.get_json()

    post.title = data.get('title', post.title)
    post.author = data.get('author', post.author)
    post.category = data.get('category', post.category)
    post.excerpt = data.get('excerpt', post.excerpt)
    post.content = data.get('content', post.content)

    db.session.commit()
    return jsonify(post.to_dict()), 200

# DELETE POST
@blog_bp.route('/<int:id>', methods=['DELETE'])
def delete_post(id):
    post = Post.query.get_or_404(id)
    db.session.delete(post)
    db.session.commit()
    return jsonify({"message": "Post deleted successfully"}), 200