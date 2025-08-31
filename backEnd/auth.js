// backEnd/auth.js
import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import Person from './model/person.js';

passport.use(
  new LocalStrategy(async (username, password, done) => {
    try {
      const user = await Person.findOne({ username });
      if (!user) {
        return done(null, false, { message: 'Incorrect Username' });
      }
      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        return done(null, false, { message: 'Incorrect Password' });
      }
      return done(null, user);
    } catch (err) {
      console.error('Error in authentication:', err);
      return done(err);
    }
  })
);

export default passport;
