from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from datetime import datetime
import logging
import random
import requests
import pandas as pd
import numpy as np
from collections import Counter

# Enhanced Regional Topic Suggester Integration
class RegionalTopicSuggester:
    def __init__(self, api_key):
        self.api_key = api_key
        self.region_codes = {
            'India': 'IN', 'United States': 'US', 'United Kingdom': 'GB',
            'Canada': 'CA', 'Australia': 'AU', 'Germany': 'DE',
            'France': 'FR', 'Japan': 'JP', 'South Korea': 'KR',
            'Brazil': 'BR', 'Mexico': 'MX', 'Singapore': 'SG',
            'UAE': 'AE', 'Thailand': 'TH', 'Philippines': 'PH'
        }

    def get_advanced_suggestions(self, region, categories, state=None, count=3):
        """Generate advanced content suggestions with viral scores and metrics"""

        # Regional trending topics database
        regional_trends = {
            'India': {
                'Technology': 'AI and Digital India Revolution',
                'Entertainment': 'Bollywood Movies and Web Series 2025',
                'Sports': 'Cricket World Cup and IPL Updates',
                'Gaming': 'Mobile Gaming India and Esports',
                'Music': 'Bollywood Hits and Independent Artists 2025',
                'Health': 'Yoga, Ayurveda and Modern Wellness',
                'Food': 'Indian Street Food and Regional Cuisine',
                'Travel': 'India Tourism 2025 and Hidden Gems',
                'Education': 'Online Learning India and Skill Development',
                'Business': 'Startup India and Digital Economy'
            },
            'Tamil Nadu': {
                'Technology': 'Chennai Tech Hub and AI Innovation',
                'Entertainment': 'Tamil Cinema and Kollywood Stars',
                'Sports': 'Chennai Super Kings and Local Sports',
                'Gaming': 'Tamil Gaming Community and Esports',
                'Music': 'Tamil Songs and AR Rahman Legacy',
                'Health': 'Siddha Medicine and Traditional Healing',
                'Food': 'Tamil Cuisine and Authentic Recipes',
                'Travel': 'Tamil Nadu Temples and Hill Stations',
                'Education': 'Tamil Nadu Engineering and Medical Colleges',
                'Business': 'Chennai IT Parks and Manufacturing Hub'
            },
            'United States': {
                'Technology': 'Silicon Valley AI and Tech Innovation',
                'Entertainment': 'Hollywood Movies and Netflix Originals',
                'Sports': 'NFL, NBA and March Madness',
                'Gaming': 'Console Gaming and PC Gaming Culture',
                'Music': 'Billboard Charts and Music Industry',
                'Health': 'Fitness Trends USA and Wellness Culture',
                'Food': 'American Cuisine and Food Culture',
                'Travel': 'US National Parks and Road Trips',
                'Education': 'College Success and Higher Education',
                'Business': 'US Stock Market and Entrepreneurship'
            }
        }

        # Content templates for different categories
        templates = {
            'Technology': [
                'Ultimate Guide to {trend} - 2025 Edition',
                'How {trend} is Revolutionizing {region}',
                'Breaking: {trend} Innovation You Must Know'
            ],
            'Entertainment': [
                'Behind the Scenes: {trend}',
                'Why {trend} is Creating Massive Buzz',
                'Fan Reactions to {trend} - Epic Compilation'
            ],
            'Sports': [
                'Best Moments from {trend}',
                'Complete Analysis: {trend} Highlights',
                'What {trend} Means for {region} Fans'
            ],
            'Gaming': [
                'Complete {trend} Guide for Beginners',
                'Pro Strategies for {trend}',
                'Latest Updates in {trend} - Game Changer'
            ],
            'Music': [
                'The Magic Behind {trend}',
                'Why {trend} is Trending Everywhere',
                'Chart-Topping Secrets of {trend}'
            ],
            'Health': [
                'Amazing Benefits of {trend}',
                'Daily Practices for {trend}',
                'Traditional Wisdom: {trend} Explained'
            ],
            'Food': [
                'How to Make Authentic {trend}',
                'Best Places to Try {trend}',
                'Secret Recipe: Traditional {trend}'
            ],
            'Travel': [
                'Ultimate {trend} Travel Guide',
                'Hidden Gems in {trend}',
                'Cultural Stories Behind {trend}'
            ],
            'Education': [
                'Master {trend} - Complete Course',
                'Career Opportunities in {trend}',
                'Success Tips for {trend} Students'
            ],
            'Business': [
                'Growth Opportunities in {trend}',
                '{trend} Success Stories',
                'Investment Potential: {trend} Analysis'
            ]
        }

        # Determine trend source
        if region == 'India' and state == 'Tamil Nadu':
            trend_source = 'Tamil Nadu'
            display_name = 'TAMIL NADU, INDIA'
        else:
            trend_source = region
            display_name = region.upper()

        results = []

        for category in categories:
            # Clean category name (remove emojis)
            clean_category = category.replace('🎬 ', '').replace('💻 ', '').replace('⚽ ', '').replace('🎮 ', '').replace('📚 ', '').replace('🏥 ', '').replace('💼 ', '').replace('✈️ ', '').replace('🍳 ', '').replace('👗 ', '')

            # Get trend for this category
            trend = regional_trends.get(trend_source, {}).get(clean_category, f'{clean_category} Trends')

            # Get templates for this category
            category_templates = templates.get(clean_category, [f'Everything about {trend}', f'Latest updates on {trend}', f'Complete guide to {trend}'])

            for i, template in enumerate(category_templates[:count]):
                suggestion_title = template.format(trend=trend, region=display_name)

                # Calculate advanced metrics
                viral_score = self._calculate_viral_score(clean_category, trend, region)
                content_strength = self._calculate_content_strength(clean_category, trend)
                popularity_score = self._calculate_popularity_score(clean_category, region, state)
                competition_level = self._calculate_competition_level(clean_category)
                engagement_potential = self._calculate_engagement_potential(clean_category, trend)

                suggestion_data = {
                    'title': suggestion_title,
                    'category': category,
                    'trend': trend,
                    'region': display_name,
                    'viral_score': viral_score,
                    'content_strength': content_strength,
                    'popularity_score': popularity_score,
                    'competition_level': competition_level,
                    'engagement_potential': engagement_potential,
                    'estimated_views': self._estimate_views(viral_score, popularity_score),
                    'difficulty_level': self._get_difficulty_level(competition_level),
                    'best_time_to_post': self._get_best_posting_time(region, clean_category),
                    'target_audience': self._get_target_audience(clean_category, region, state),
                    'content_length': self._suggest_content_length(clean_category),
                    'monetization_potential': self._calculate_monetization_potential(clean_category, viral_score)
                }
                results.append(suggestion_data)

        # Sort by viral score
        results.sort(key=lambda x: x['viral_score'], reverse=True)
        return results

    def _calculate_viral_score(self, category, trend, region):
        """Calculate viral potential score (0-100)"""
        base_score = 50

        viral_categories = {
            'Entertainment': 25, 'Gaming': 20, 'Music': 20, 'Sports': 15,
            'Technology': 10, 'Food': 10, 'Health': 5, 'Education': 5,
            'Business': 3, 'Travel': 8
        }

        base_score += viral_categories.get(category, 5)

        if 'India' in region:
            base_score += random.randint(5, 15)
        elif 'Tamil Nadu' in region:
            base_score += random.randint(8, 20)

        if any(word in trend.lower() for word in ['ai', 'cricket', 'bollywood', 'gaming', 'viral']):
            base_score += random.randint(5, 15)

        return min(100, max(20, base_score + random.randint(-10, 10)))

    def _calculate_content_strength(self, category, trend):
        """Calculate content strength (0-100)"""
        base_strength = 60

        strength_multipliers = {
            'Entertainment': 1.3, 'Sports': 1.2, 'Music': 1.2, 'Gaming': 1.15,
            'Technology': 1.1, 'Food': 1.05, 'Education': 1.0, 'Health': 0.95,
            'Business': 0.9, 'Travel': 1.0
        }

        base_strength *= strength_multipliers.get(category, 1.0)

        if any(word in trend.lower() for word in ['innovation', 'breaking', 'exclusive', 'secret']):
            base_strength += 15

        return min(100, max(30, int(base_strength + random.randint(-8, 12))))

    def _calculate_popularity_score(self, category, region, state):
        """Calculate popularity score (0-100)"""
        if 'India' in region:
            category_popularity = {
                'Entertainment': 85, 'Sports': 80, 'Music': 75, 'Gaming': 70,
                'Food': 65, 'Technology': 70, 'Health': 55, 'Education': 60,
                'Business': 50, 'Travel': 60
            }
        elif state == 'Tamil Nadu':
            category_popularity = {
                'Entertainment': 90, 'Sports': 85, 'Music': 80, 'Food': 75,
                'Gaming': 65, 'Technology': 75, 'Health': 60, 'Education': 70,
                'Business': 55, 'Travel': 70
            }
        else:
            category_popularity = {cat: 60 for cat in ['Entertainment', 'Sports', 'Music', 'Gaming', 'Food', 'Technology', 'Health', 'Education', 'Business', 'Travel']}

        return category_popularity.get(category, 50) + random.randint(-5, 10)

    def _calculate_competition_level(self, category):
        """Calculate competition level"""
        competition_levels = {
            'Entertainment': 'High', 'Gaming': 'Very High', 'Music': 'High',
            'Technology': 'Medium', 'Sports': 'High', 'Food': 'Medium',
            'Education': 'Medium', 'Health': 'Low', 'Business': 'Low',
            'Travel': 'Medium'
        }
        return competition_levels.get(category, 'Medium')

    def _calculate_engagement_potential(self, category, trend):
        """Calculate engagement potential (0-100)"""
        base_engagement = 45

        engagement_rates = {
            'Entertainment': 80, 'Gaming': 75, 'Sports': 70, 'Music': 65,
            'Food': 60, 'Technology': 50, 'Travel': 55, 'Education': 45,
            'Health': 40, 'Business': 35
        }

        base_engagement += engagement_rates.get(category, 45)

        if any(word in trend.lower() for word in ['reaction', 'review', 'vs', 'challenge']):
            base_engagement += 15

        return min(100, base_engagement + random.randint(-5, 15))

    def _estimate_views(self, viral_score, popularity_score):
        """Estimate potential video views"""
        base_views = 1000
        multiplier = ((viral_score + popularity_score) / 100) * 50
        return int(base_views * multiplier * random.uniform(0.5, 2.5))

    def _get_difficulty_level(self, competition_level):
        """Get difficulty level based on competition"""
        difficulty_map = {
            'Low': 'Easy', 'Medium': 'Moderate', 
            'High': 'Challenging', 'Very High': 'Expert'
        }
        return difficulty_map.get(competition_level, 'Moderate')

    def _get_best_posting_time(self, region, category):
        """Get optimal posting time"""
        if 'India' in region or 'Tamil Nadu' in region:
            times = {
                'Entertainment': '7-9 PM IST', 'Gaming': '8-11 PM IST',
                'Sports': '6-8 PM IST', 'Music': '7-9 PM IST',
                'Food': '12-2 PM, 7-9 PM IST', 'Technology': '10 AM-12 PM, 8-10 PM IST',
                'Education': '4-7 PM IST', 'Health': '6-8 AM, 7-9 PM IST'
            }
        else:
            times = {cat: 'Peak local evening hours' for cat in ['Entertainment', 'Gaming', 'Sports', 'Music', 'Food', 'Technology', 'Education', 'Health']}

        return times.get(category, 'Evening hours')

    def _get_target_audience(self, category, region, state):
        """Identify target audience"""
        if state == 'Tamil Nadu':
            audiences = {
                'Entertainment': 'Tamil movie fans and cinema enthusiasts, 18-35 years',
                'Sports': 'Cricket enthusiasts and CSK fans, 16-45 years',
                'Music': 'Tamil music lovers and AR Rahman fans, 15-40 years',
                'Food': 'Tamil cuisine enthusiasts and home cooks, 20-50 years',
                'Gaming': 'Tamil gamers and mobile gaming community, 16-30 years',
                'Technology': 'Chennai tech professionals and students, 18-35 years'
            }
        else:
            audiences = {
                'Entertainment': 'Movie and TV enthusiasts, 18-35 years',
                'Sports': 'Sports fans and athletes, 16-45 years',
                'Gaming': 'Gamers and esports enthusiasts, 16-30 years',
                'Technology': 'Tech professionals and enthusiasts, 20-40 years',
                'Music': 'Music lovers and artists, 15-40 years',
                'Food': 'Food enthusiasts and home cooks, 20-50 years'
            }

        return audiences.get(category, 'General audience, 18-45 years')

    def _suggest_content_length(self, category):
        """Suggest optimal content length"""
        lengths = {
            'Entertainment': '8-12 minutes', 'Gaming': '10-20 minutes',
            'Sports': '5-10 minutes', 'Music': '3-6 minutes',
            'Food': '5-15 minutes', 'Technology': '8-15 minutes',
            'Education': '10-20 minutes', 'Health': '8-12 minutes',
            'Business': '10-15 minutes', 'Travel': '8-15 minutes'
        }
        return lengths.get(category, '8-12 minutes')

    def _calculate_monetization_potential(self, category, viral_score):
        """Calculate monetization potential"""
        base_potential = {
            'Technology': 'High', 'Business': 'High', 'Education': 'Medium',
            'Gaming': 'High', 'Entertainment': 'Medium', 'Food': 'Medium',
            'Health': 'Medium', 'Travel': 'Medium', 'Sports': 'Medium',
            'Music': 'Low'
        }

        potential = base_potential.get(category, 'Medium')

        if viral_score > 80:
            potential = 'Very High' if potential in ['High', 'Medium'] else 'High'

        return potential

# Flask app setup
app = Flask(__name__)
CORS(app)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# IN-MEMORY USER STORAGE WITH TEST ACCOUNTS
IN_MEMORY_USERS = {
    'testuser1': {
        'username': 'testuser1',
        'password': 'password123',
        'nationality': 'India',
        'interests': ['🎬 Entertainment', '💻 Technology', '⚽ Sports'],
        'created_at': datetime.now(),
        'profile_completed': True
    },
    'creator_usa': {
        'username': 'creator_usa',
        'password': 'test123',
        'nationality': 'United States',
        'interests': ['🎮 Gaming', '💻 Technology', '🎵 Music'],
        'created_at': datetime.now(),
        'profile_completed': True
    },
    'content_uk': {
        'username': 'content_uk',
        'password': 'demo123',
        'nationality': 'United Kingdom',
        'interests': ['📚 Education', '💼 Business', '🏥 Health'],
        'created_at': datetime.now(),
        'profile_completed': True
    },
    'tamil_creator': {
        'username': 'tamil_creator',
        'password': 'tamil123',
        'nationality': 'India',
        'state': 'Tamil Nadu',
        'interests': ['🎬 Entertainment', '🍳 Food & Cooking', '🎵 Music'],
        'created_at': datetime.now(),
        'profile_completed': True
    }
}

# Countries list
COUNTRIES = [
    'India', 'United States', 'United Kingdom', 'Canada', 'Australia',
    'Germany', 'France', 'Japan', 'South Korea', 'Brazil', 'Mexico',
    'Singapore', 'UAE', 'Thailand', 'Philippines', 'Indonesia', 'Vietnam',
    'Malaysia', 'Pakistan', 'Bangladesh', 'Sri Lanka', 'Nepal', 'Myanmar',
    'Taiwan', 'Hong Kong', 'China', 'Russia', 'Ukraine', 'Poland', 'Spain',
    'Italy', 'Netherlands', 'Belgium', 'Sweden', 'Norway', 'Denmark',
    'Finland', 'Switzerland', 'Austria', 'Czech Republic', 'Hungary',
    'Romania', 'Bulgaria', 'Greece', 'Turkey', 'Israel', 'Saudi Arabia',
    'Egypt', 'Nigeria', 'South Africa', 'Kenya', 'Ghana', 'Morocco',
    'Tunisia', 'Algeria', 'Ethiopia', 'Uganda', 'Tanzania', 'Zambia',
    'Zimbabwe', 'Botswana', 'Namibia', 'Mozambique', 'Madagascar',
    'Argentina', 'Chile', 'Peru', 'Colombia', 'Venezuela', 'Ecuador',
    'Bolivia', 'Paraguay', 'Uruguay', 'Costa Rica', 'Panama', 'Guatemala',
    'Honduras', 'El Salvador', 'Nicaragua', 'Dominican Republic', 'Cuba',
    'Jamaica', 'Trinidad and Tobago', 'Barbados', 'New Zealand', 'Fiji'
]

# Initialize Enhanced Regional Topic Suggester
API_KEY = os.getenv('YOUTUBE_API_KEY', 'AIzaSyBlXXCEvOf_ok-UJL77sMdV9yJ5lrch8_Q')
suggester = RegionalTopicSuggester(API_KEY)

@app.route('/')
def home():
    """API health check"""
    return jsonify({
        'status': 'success',
        'message': '🚀 AI Content Predictor - Complete System',
        'storage': 'In-Memory (Enhanced with Regional AI)',
        'features': [
            '📊 Interactive Statistics Dashboard',
            '🎯 Smart Content Recommendations', 
            '🌍 Regional Trending Analysis',
            '🤖 Advanced AI-Powered Predictions',
            '🎭 Multi-Level Interest Selection',
            '🔥 Enhanced Regional Topic Suggester',
            '📈 Viral Score Analytics',
            '🎪 Tamil Nadu Specific Support'
        ],
        'version': '3.0.0 - Complete AI Integration',
        'test_users': list(IN_MEMORY_USERS.keys()),
        'ai_engine': 'Enhanced Regional Topic Suggester v2.0'
    })

@app.route('/countries', methods=['GET'])
def get_countries():
    """Get list of supported countries"""
    return jsonify({
        'status': 'success',
        'countries': COUNTRIES,
        'total': len(COUNTRIES)
    })

@app.route('/register', methods=['POST'])
def register():
    """User registration"""
    try:
        data = request.get_json()
        username = data.get('username')
        password = data.get('password')
        nationality = data.get('nationality', 'India')
        state = data.get('state')  # Optional state field

        if not username or not password:
            return jsonify({'status': 'error', 'message': 'Username and password required'}), 400

        if username in IN_MEMORY_USERS:
            return jsonify({'status': 'error', 'message': 'Username already exists'}), 400

        user_data = {
            'username': username,
            'password': password,
            'nationality': nationality,
            'interests': [],
            'created_at': datetime.now(),
            'profile_completed': False
        }

        if state:
            user_data['state'] = state

        IN_MEMORY_USERS[username] = user_data

        logger.info(f"✅ User registered: {username} from {nationality}")

        return jsonify({
            'status': 'success',
            'message': 'Registration successful',
            'username': username,
            'nationality': nationality
        })

    except Exception as e:
        logger.error(f"Registration error: {e}")
        return jsonify({'status': 'error', 'message': 'Registration failed'}), 500

@app.route('/login', methods=['POST'])
def login():
    """User authentication"""
    try:
        data = request.get_json()
        username = data.get('username')
        password = data.get('password')

        if not username or not password:
            return jsonify({'status': 'error', 'message': 'Username and password required'}), 400

        user = IN_MEMORY_USERS.get(username)
        if not user or user.get('password') != password:
            return jsonify({'status': 'error', 'message': 'Invalid credentials'}), 401

        logger.info(f"✅ User logged in: {username}")

        return jsonify({
            'status': 'success',
            'message': 'Login successful',
            'username': username,
            'nationality': user.get('nationality', 'India'),
            'state': user.get('state'),
            'profile_completed': user.get('profile_completed', False),
            'interests': user.get('interests', [])
        })

    except Exception as e:
        logger.error(f"Login error: {e}")
        return jsonify({'status': 'error', 'message': 'Login failed'}), 500

@app.route('/statistics/<username>', methods=['GET'])
def get_statistics(username):
    """Get regional trending statistics"""
    try:
        user = IN_MEMORY_USERS.get(username)
        if not user:
            return jsonify({'status': 'error', 'message': 'User not found'}), 404

        nationality = user.get('nationality', 'India')
        state = user.get('state')

        # Enhanced statistics with state support
        if nationality == 'India' and state == 'Tamil Nadu':
            mock_statistics = {
                'region': f'{state}, {nationality}',
                'trending_categories': {
                    'Entertainment': 40,  # Higher for Tamil Nadu
                    'Food & Cooking': 25,
                    'Music': 20,
                    'Technology': 10,
                    'Sports': 5
                },
                'trending_keywords': [
                    {'keyword': 'Tamil Cinema', 'frequency': 50},
                    {'keyword': 'Chennai Food', 'frequency': 45},
                    {'keyword': 'AR Rahman', 'frequency': 40},
                    {'keyword': 'Tech Mahindra', 'frequency': 35},
                    {'keyword': 'CSK Cricket', 'frequency': 30},
                    {'keyword': 'Kollywood', 'frequency': 28},
                    {'keyword': 'Tamil Recipes', 'frequency': 25},
                    {'keyword': 'Chennai IT Hub', 'frequency': 22}
                ],
                'total_trending_topics': 180,
                'last_updated': datetime.now().isoformat(),
                'special_focus': 'Tamil Nadu regional trends with Chennai tech and cultural content'
            }
        else:
            mock_statistics = {
                'region': nationality,
                'trending_categories': {
                    'Entertainment': 35,
                    'Technology': 25,
                    'Sports': 20,
                    'Gaming': 10,
                    'Education': 10
                },
                'trending_keywords': [
                    {'keyword': 'AI Revolution', 'frequency': 45},
                    {'keyword': 'Cricket Updates', 'frequency': 38},
                    {'keyword': 'Bollywood News', 'frequency': 32},
                    {'keyword': 'Tech Innovation', 'frequency': 28},
                    {'keyword': 'Gaming Tips', 'frequency': 25},
                    {'keyword': 'Music Trends', 'frequency': 22},
                    {'keyword': 'Food Recipes', 'frequency': 20},
                    {'keyword': 'Travel Guide', 'frequency': 18}
                ],
                'total_trending_topics': 156,
                'last_updated': datetime.now().isoformat()
            }

        logger.info(f"📊 Statistics generated for {username} ({nationality})")

        return jsonify({
            'status': 'success',
            'statistics': mock_statistics
        })

    except Exception as e:
        logger.error(f"Statistics error: {e}")
        return jsonify({'status': 'error', 'message': 'Failed to fetch statistics'}), 500

@app.route('/set_interests', methods=['POST'])
def set_interests():
    """Save user interests"""
    try:
        data = request.get_json()
        username = data.get('username')
        interests = data.get('interests', [])

        if not username:
            return jsonify({'status': 'error', 'message': 'Username required'}), 400

        user = IN_MEMORY_USERS.get(username)
        if not user:
            return jsonify({'status': 'error', 'message': 'User not found'}), 404

        user['interests'] = interests
        user['profile_completed'] = True
        user['interests_updated_at'] = datetime.now()

        logger.info(f"🎯 Interests updated for {username}: {len(interests)} categories")

        return jsonify({
            'status': 'success',
            'message': 'Interests saved successfully',
            'interests_count': len(interests)
        })

    except Exception as e:
        logger.error(f"Set interests error: {e}")
        return jsonify({'status': 'error', 'message': 'Failed to save interests'}), 500

@app.route('/recommendations/<username>', methods=['GET'])
def get_recommendations(username):
    """Get smart content recommendations"""
    try:
        user = IN_MEMORY_USERS.get(username)
        if not user:
            return jsonify({'status': 'error', 'message': 'User not found'}), 404

        nationality = user.get('nationality', 'India')
        state = user.get('state')
        interests = user.get('interests', [])

        if not interests:
            return jsonify({'status': 'error', 'message': 'No interests found. Please complete profile.'}), 400

        # Enhanced recommendations with state support
        mock_recommendations = []
        for i, interest in enumerate(interests[:5]):

            # Special handling for Tamil Nadu
            if nationality == 'India' and state == 'Tamil Nadu':
                if '🎬 Entertainment' in interest:
                    title = f"Tamil Cinema Trends and Kollywood Updates"
                    trend = f"Tamil movie industry insights"
                elif '🍳 Food' in interest:
                    title = f"Authentic Tamil Cuisine and Chennai Food Scene"
                    trend = f"Tamil Nadu traditional and modern food culture"
                elif '🎵 Music' in interest:
                    title = f"Tamil Music Industry and AR Rahman Legacy"
                    trend = f"Tamil music trends and cultural impact"
                else:
                    title = f"Latest {interest} Trends in Tamil Nadu"
                    trend = f"{interest} specifically for Tamil Nadu audience"
            else:
                title = f"Latest {interest} Trends You Should Know"
                trend = f"{interest} in {nationality}"

            mock_recommendations.append({
                'title': title,
                'category': interest,
                'trend': trend,
                'viral_score': 75 + (i * 5),
                'content_strength': 80 - (i * 2),
                'popularity_score': 70 + (i * 3),
                'difficulty_level': ['Easy', 'Medium', 'Hard'][i % 3],
                'estimated_views': f"{(50 + i * 10)}K",
                'monetization_potential': ['High', 'Medium', 'High'][i % 3],
                'best_time_to_post': '7-9 PM IST' if nationality == 'India' else 'Evening hours',
                'target_audience': f"{interest} enthusiasts, 18-35 years",
                'content_angles': [
                    f"Complete beginner's guide to {interest}",
                    f"Advanced {interest} techniques revealed",
                    f"Common {interest} mistakes to avoid"
                ]
            })

        logger.info(f"📋 Recommendations generated for {username}: {len(mock_recommendations)} items")

        return jsonify({
            'status': 'success',
            'recommendations': mock_recommendations,
            'user_profile': {
                'username': username,
                'nationality': nationality,
                'state': state,
                'interests_count': len(interests)
            }
        })

    except Exception as e:
        logger.error(f"Recommendations error: {e}")
        return jsonify({'status': 'error', 'message': 'Failed to fetch recommendations'}), 500

@app.route('/predict', methods=['POST'])
def predict():
    """🤖 ENHANCED AI-POWERED CONTENT PREDICTIONS with Regional Topic Suggester"""
    try:
        data = request.get_json()
        username = data.get('username')
        region = data.get('region', 'India')
        categories = data.get('categories', [])
        state = data.get('state')

        if not username or not categories:
            return jsonify({
                'status': 'error', 
                'message': 'Username and categories required'
            }), 400

        user = IN_MEMORY_USERS.get(username)
        if not user:
            return jsonify({'status': 'error', 'message': 'User not found'}), 404

        logger.info(f"🤖 Generating ENHANCED AI predictions for {username}: {categories}")

        # Use the Enhanced Regional Topic Suggester
        predictions = suggester.get_advanced_suggestions(
            region=region,
            categories=categories,
            state=state,
            count=3  # 3 predictions per category
        )

        # Format predictions with enhanced data
        formatted_predictions = []
        for prediction in predictions:
            formatted_predictions.append({
                'title': prediction['title'],
                'category': prediction['category'],
                'trend': prediction['trend'],
                'region': prediction['region'],
                'viral_score': prediction['viral_score'],
                'content_strength': prediction['content_strength'],
                'popularity_score': prediction['popularity_score'],
                'competition_level': prediction['competition_level'],
                'engagement_potential': prediction['engagement_potential'],
                'estimated_views': prediction['estimated_views'],
                'difficulty_level': prediction['difficulty_level'],
                'best_time_to_post': prediction['best_time_to_post'],
                'target_audience': prediction['target_audience'],
                'content_length': prediction['content_length'],
                'monetization_potential': prediction['monetization_potential'],
                'confidence_score': (prediction['viral_score'] + prediction['content_strength']) / 2,
                'description': f"AI-powered content suggestion based on {prediction['trend']} using Enhanced Regional Topic Suggester v2.0"
            })

        logger.info(f"✅ ENHANCED AI predictions generated: {len(formatted_predictions)} items")

        return jsonify({
            'status': 'success',
            'predictions': formatted_predictions,
            'metadata': {
                'username': username,
                'region': region,
                'state': state,
                'categories': categories,
                'prediction_count': len(formatted_predictions),
                'generated_at': datetime.now().isoformat(),
                'ai_engine': 'Enhanced Regional Topic Suggester v2.0',
                'features_used': [
                    'Advanced Viral Score Calculation',
                    'Regional Content Analysis', 
                    'Competition Level Assessment',
                    'Engagement Potential Modeling',
                    'Monetization Analysis',
                    'Target Audience Identification'
                ]
            }
        })

    except Exception as e:
        logger.error(f"Prediction error: {e}")
        return jsonify({
            'status': 'error', 
            'message': f'Enhanced prediction failed: {str(e)}'
        }), 500

@app.route('/user/<username>', methods=['GET'])
def get_user(username):
    """Get user information"""
    try:
        user = IN_MEMORY_USERS.get(username)
        if not user:
            return jsonify({'status': 'error', 'message': 'User not found'}), 404

        user_data = {
            'username': user['username'],
            'nationality': user.get('nationality', 'India'),
            'state': user.get('state'),
            'interests': user.get('interests', []),
            'profile_completed': user.get('profile_completed', False),
            'created_at': user.get('created_at').isoformat() if user.get('created_at') else None
        }

        return jsonify({
            'status': 'success',
            'user': user_data
        })

    except Exception as e:
        logger.error(f"Get user error: {e}")
        return jsonify({'status': 'error', 'message': 'Failed to fetch user'}), 500

@app.route('/analytics', methods=['GET'])
def get_analytics():
    """Get platform analytics"""
    try:
        total_users = len(IN_MEMORY_USERS)
        completed_profiles = sum(1 for u in IN_MEMORY_USERS.values() if u.get('profile_completed', False))

        nationality_counts = {}
        for user in IN_MEMORY_USERS.values():
            nationality = user.get('nationality', 'Unknown')
            nationality_counts[nationality] = nationality_counts.get(nationality, 0) + 1

        nationality_stats = [{'_id': k, 'count': v} for k, v in sorted(nationality_counts.items(), key=lambda x: x[1], reverse=True)]

        analytics_data = {
            'total_users': total_users,
            'completed_profiles': completed_profiles,
            'completion_rate': (completed_profiles / total_users * 100) if total_users > 0 else 0,
            'nationality_distribution': nationality_stats,
            'last_updated': datetime.now().isoformat(),
            'ai_engine_status': 'Enhanced Regional Topic Suggester v2.0 - Active',
            'supported_regions': len(suggester.region_codes),
            'features_active': [
                'Advanced AI Predictions',
                'Regional Content Analysis',
                'Tamil Nadu Specific Support',
                'Viral Score Calculation',
                'Competition Analysis'
            ]
        }

        return jsonify({
            'status': 'success',
            'analytics': analytics_data
        })

    except Exception as e:
        logger.error(f"Analytics error: {e}")
        return jsonify({'status': 'error', 'message': 'Failed to fetch analytics'}), 500

if __name__ == '__main__':
    port = int(os.getenv('FLASK_PORT', 5000))
    debug = os.getenv('FLASK_ENV', 'production') == 'development'

    logger.info(f"🚀 Starting AI Content Predictor - Complete System on port {port}")
    logger.info("💾 Storage: In-Memory (Enhanced with Regional AI)")
    logger.info(f"👥 Pre-loaded test users: {list(IN_MEMORY_USERS.keys())}")
    logger.info("🌟 Features: Enhanced AI Predictions + Regional Analysis + Tamil Nadu Support")
    logger.info("🤖 AI Engine: Enhanced Regional Topic Suggester v2.0")

    app.run(host='0.0.0.0', port=port, debug=debug)
