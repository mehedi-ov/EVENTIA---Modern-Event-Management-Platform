import { collection, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';

export const checkFirestoreData = async () => {
  try {
    console.log('🔍 Checking Firestore data...');
    
    // Check events collection
    const eventsSnapshot = await getDocs(collection(db, 'events'));
    const events = eventsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    console.log(`📊 Total events in database: ${events.length}`);
    events.forEach(event => {
      console.log(`🎪 Event: ${event.title} (ID: ${event.id})`);
    });
    
    // Check users collection
    const usersSnapshot = await getDocs(collection(db, 'users'));
    const users = usersSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    console.log(`👥 Total users in database: ${users.length}`);
    
    // Check reviews collection
    const reviewsSnapshot = await getDocs(collection(db, 'reviews'));
    const reviews = reviewsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    console.log(`⭐ Total reviews in database: ${reviews.length}`);
    
    return {
      events: events.length,
      users: users.length,
      reviews: reviews.length,
      eventTitles: events.map(e => e.title),
      userEmails: users.map(u => u.email)
    };
  } catch (error) {
    console.error('❌ Error checking Firestore:', error);
    return { 
      error: error.message,
      events: 0,
      users: 0,
      reviews: 0
    };
  }
};