import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';




describe('AuthService', () => {
  let service: AuthService;

//פונקציה שמריצה קוד לפני כל בדיקה בקבוצה.
  beforeEach(async () => {
    //פונקציה שמייצרת מודול בדיקה.
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuthService],
    }).compile();
    
//זהו השלב שבו אנחנו לוקחים את ה-service מתוך המודול.
//service עכשיו הוא אובייקט של AuthService שאפשר לקרוא לו פונקציות ולבדוק אותן בבדיקות.
    service = module.get<AuthService>(AuthService);
  });

 
it('should return "Hello World!"', () => {
  expect(service.getHello()).toBe('Hello World!');
});
  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});



