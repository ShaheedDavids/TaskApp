import os
import logging
import sqlite3

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def apply_sqlite_migrations(engine, model_class, migrations_folder):
    """
    Apply SQL migrations from the migrations folder to the database.
    
    Args:
        engine: SQLAlchemy engine
        model_class: SQLAlchemy model base class
        migrations_folder: Path to migrations folder
    """
    try:
        # Create database tables if they don't exist
        model_class.metadata.create_all(bind=engine)
        
        # Get list of migration files
        if not os.path.exists(migrations_folder):
            logger.info(f"Migrations folder {migrations_folder} does not exist.")
            return
            
        # Get list of SQL migration files sorted by name
        migration_files = sorted([f for f in os.listdir(migrations_folder) if f.endswith('.sql')])
        
        if not migration_files:
            logger.info("No migration files found.")
            return
            
        # Get database connection
        with engine.connect() as connection:
            conn = connection.connection
            cursor = conn.cursor()
            
            # Create migrations table if it doesn't exist
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS migrations (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    filename TEXT UNIQUE NOT NULL,
                    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            ''')
            
            # Get list of applied migrations
            cursor.execute('SELECT filename FROM migrations')
            applied_migrations = set(row[0] for row in cursor.fetchall())
            
            # Apply migrations that haven't been applied yet
            for filename in migration_files:
                if filename in applied_migrations:
                    logger.info(f"Migration {filename} already applied.")
                    continue
                    
                # Skip example file
                if filename.startswith('000_'):
                    logger.info(f"Skipping example migration {filename}.")
                    continue
                    
                logger.info(f"Applying migration {filename}...")
                
                # Read and execute migration file
                with open(os.path.join(migrations_folder, filename), 'r') as f:
                    sql = f.read()
                    cursor.executescript(sql)
                
                # Mark migration as applied
                cursor.execute('INSERT INTO migrations (filename) VALUES (?)', (filename,))
                conn.commit()
                logger.info(f"Migration {filename} applied successfully.")
                
        logger.info("All migrations applied successfully.")
    except Exception as e:
        logger.error(f"Error applying migrations: {e}")
        raise 