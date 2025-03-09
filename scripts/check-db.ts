import clientPromise from '../lib/db';

async function checkConnection() {
  try {
    const client = await clientPromise;
    const db = client.db("freelance");
    
    // Пробуем получить список коллекций
    const collections = await db.listCollections().toArray();
    console.log('✅ MongoDB подключена успешно');
    console.log('Доступные коллекции:', collections.map(c => c.name));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Ошибка подключения к MongoDB:', error);
    process.exit(1);
  }
}

checkConnection(); 