// 1. Product interfeysi
interface Product {
  id:          number;
  name:        string;
  price:       number;
  description: string;
}

// 2. Partial<T>
type ProductUpdate = Partial<Product>;

function updateProduct(
  current: Product,
  changes: ProductUpdate
): Product {
  return { ...current, ...changes };
}

// 3. Readonly<T>
type ReadonlyProduct = Readonly<Product>;

const readonlyProduct: ReadonlyProduct = {
  id: 1, name: "Laptop", price: 1500, description: "Gaming laptop"
};

const updatedProduct = updateProduct(
  { id: 1, name: "Laptop", price: 1500, description: "Gaming" },
  { price: 1200, description: "Yangilangan laptop" }
);




namespace MathOperations {
  export function add(a: number, b: number): number {
    return a + b;
  }

  export function subtract(a: number, b: number): number {
    return a - b;
  }

  export function multiply(a: number, b: number): number {
    return a * b;
  }
}

// Namespace funksiyalaridan foydalanish
const sum    = MathOperations.add(10, 5);      // 15
const diff   = MathOperations.subtract(10, 5); // 5
const multiplyResult = MathOperations.multiply(10, 5); // 50



// Class dekoratori
function LogClass(target: any) {
  const original = target;
  const newConstructor: any = function(...args: any[]) {
    console.log("Class initialized");
    return new original(...args);
  };
  newConstructor.prototype = original.prototype;
  return newConstructor;
}

// Metod dekoratori
function LogMethod(
  target: any,
  key: string,
  descriptor: PropertyDescriptor
): PropertyDescriptor {
  const original = descriptor.value;
  descriptor.value = function(...args: any[]) {
    console.log(`Method "${key}" called with:`, args);
    return original.apply(this, args);
  };
  return descriptor;
}

@LogClass
class OrderService {

  createOrder(userId: number, item: string): string {
    return `Order: ${item} for user #${userId}`;
  }
}

const service = new OrderService();
service.createOrder(42, "Laptop");



// Generik filterByProperty funksiyasi
function filterByProperty<T>(
  items: T[],
  key:   keyof T,
  value: any
): T[] {
  return items.filter(item => item[key] === value);
}

// Misol: mahsulotlar ro'yxati
const productsList: Product[] = [
  { id: 1, name: "Laptop",  price: 1500, description: "Gaming" },
  { id: 2, name: "Phone",   price: 800,  description: "Flagship" },
  { id: 3, name: "Tablet",  price: 800,  description: "Pro model" },
  { id: 4, name: "Monitor", price: 600,  description: "4K" },
];

// narxi 800 bo'lgan mahsulotlarni filtrlash
const result = filterByProperty(productsList, "price", 800);
// → [ Phone, Tablet ]

// foydalanuvchilar uchun ham ishlaydi
interface SimpleUser { id: number; role: string; name: string; }
const users: SimpleUser[] = [
  { id: 1, role: "admin", name: "Ali" },
  { id: 2, role: "user",  name: "Vali" },
  { id: 3, role: "admin", name: "Gani" },
];
const admins = filterByProperty(users, "role", "admin");
// → [ Ali, Gani ]


// 1. UserClass class
class UserClass {
  id:    number;
  name:  string;
  email: string;
  password: string;
  role: string;

  constructor(id: number, name: string, email: string) {
    this.id    = id;
    this.name  = name;
    this.email = email;
    this.password = "";
    this.role = "user";
  }

  updateInfo(data: string): void {
    if (typeof data !== "string" || data.trim() === "") {
      throw new Error("Xato: qiymat string va bo'sh bo'lmasligi kerak!");
    }
    console.log("Ma'lumot yangilandi:", data);
  }
}

// 2. Partial<UserClass> bilan yangilash funksiyasi
function updateUser(user: UserClass, changes: Partial<Pick<UserClass, 'id' | 'name' | 'email' | 'password' | 'role'>>): UserClass {
  const updated = Object.assign(new UserClass(user.id, user.name, user.email), user, changes);
  return updated;
}

// 3. Ishlatish
const userClass    = new UserClass(1, "Ali", "ali@mail.com");
const updatedUser = updateUser(userClass, { name: "Vali", email: "vali@mail.com" });

userClass.updateInfo("yangi ma'lumot");
// userClass.updateInfo(""); // → Error



// 1. unknown — son bo'lsa 2 ga ko'paytiradi
function doubleIfNumber(value: unknown): number | string {
  if (typeof value === "number") {
    return value * 2;
  }
  return "Qiymat son emas";
}

// 2. never — hech qachon bajarilmaydigan shartni tekshiradi
type Status = "active" | "inactive" | "banned";

function assertNever(value: never): never {
  throw new Error(`Kutilmagan holat: ${value}`);
}

function handleStatus(status: Status): string {
  switch (status) {
    case "active":   return "Foydalanuvchi faol";
    case "inactive": return "Foydalanuvchi nofaol";
    case "banned":   return "Foydalanuvchi bloklangan";
    default:         return assertNever(status);
  }
}

// 3. Ishlatish
doubleIfNumber(21);
doubleIfNumber("salom");
handleStatus("active");



// 1. ExcludeKeys utility type
type ExcludeKeys<T, K extends keyof T> = Omit<T, K>;

// 2. UserProfile interfeysida sinab ko'rish
interface UserProfile {
  id:       number;
  name:     string;
  email:    string;
  password: string;
  role:     string;
  updateInfo?: (data: string) => void;
}

// 3. password va role ni chiqarib tashlash
type PublicUser = ExcludeKeys<UserProfile, "password" | "role">;

// 4. Faqat id ni chiqarib tashlash
type UserWithoutId = ExcludeKeys<UserProfile, "id">;

// 5. Ishlatish
const publicUser: PublicUser = {
  id:    1,
  name:  "Ali",
  email: "ali@mail.com",
};

const newUser: UserWithoutId = {
  name:     "Vali",
  email:    "vali@mail.com",
  password: "secret123",
  role:     "admin",
  updateInfo: (data: string) => console.log(data),
};






// 1. fetchData decorator (1 sekund delay bilan)
class ApiService {
  async fetchUser(id: number): Promise<UserProfile> {
    console.log(`"fetchUser" chaqirildi, argumentlar:`, [id]);
    const response = await fetch(`/api/users/${id}`);
    const result = await response.json();
    console.log(`"fetchUser" natijasi:`, result);
    return result;
  }

  async saveData<T>(endpoint: string, data: T): Promise<boolean> {
    console.log(`"saveData" chaqirildi, argumentlar:`, [endpoint, data]);
    const res = await fetch(endpoint, {
      method: "POST",
      body:   JSON.stringify(data),
    });
    const result = res.ok;
    console.log(`"saveData" natijasi:`, result);
    return result;
  }
}

// 3. Chaqirish (commented out for browser context)
// const api = new ApiService();
// await api.fetchUser(1);
// await api.saveData("/api/save", { name: "Ali" });



// 1. Decorator: fetchData (1 sekund delay bilan)
function fetchData(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const original = descriptor.value;

  descriptor.value = function (...args: any[]) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(original.apply(this, args));
      }, 1000);
    });
  };
}

// 2. Utility type: password ni olib tashlash
type SimpleUserType = {
  id: number;
  name: string;
  password: string;
};

type SafeUser = Omit<SimpleUserType, "password">;

// 3. unknown parametr bilan funksiya
function handleUnknown(input: unknown): void {
  if (typeof input === "string") {
    console.log("String:", input.toUpperCase());
  } else if (typeof input === "number") {
    console.log("Number:", input * 2);
  } else if (Array.isArray(input)) {
    console.log("Array length:", input.length);
  } else {
    console.log("Unknown type");
  }
}

// 4. Pick<T, K>
type UserPreview = Pick<SimpleUserType, "id" | "name">;

// 5. @Timestamp decorator
function Timestamp(constructor: any) {
  constructor.prototype.createdAt = new Date();
}

// 6. ExpensiveProduct + generic filter
type ExpensiveProduct = {
  name: string;
  price: number;
};

function filterExpensive<T extends ExpensiveProduct>(items: T[]): T[] {
  return items.filter((item) => item.price > 100);
}

// 7. Property decorator
function makeReadonly(target: any, propertyKey: string) {
  Object.defineProperty(target.prototype, propertyKey, {
    writable: false,
  });
}

// CLASS (decoratorlar bilan)
class ExampleUser {
  id: number;
  name: string;
  role: string;
  createdAt?: Date;

  constructor(id: number, name: string, role: string) {
    this.id = id;
    this.name = name;
    this.role = role;
    // Simulate Timestamp decorator
    this.createdAt = new Date();
  }

  getData() {
    return new Promise<string>((resolve) => {
      setTimeout(() => {
        resolve("Data keldi!");
      }, 1000);
    });
  }
}

// Auto-apply Timestamp effect
ExampleUser.prototype.createdAt = new Date();

// 8. Namespace + divide function
namespace MathUtils {
  export function divide(a: number, b: number): number {
    if (b === 0) {
      throw new Error("0 ga bo‘lish mumkin emas!");
    }
    return a / b;
  }
}

// TEST QISMI

// Decorator test
const exampleUser = new ExampleUser(1, "Ali", "admin");

exampleUser.getData().then((res: any) => console.log(res));

// Readonly test
// exampleUser.role = "user"; ❌ xatolik bo'ladi

// Timestamp test
console.log((exampleUser as any).createdAt);

// Unknown test
handleUnknown("hello");
handleUnknown(10);
handleUnknown([1, 2, 3]);

// Product filter test
const expensiveProducts: ExpensiveProduct[] = [
  { name: "Phone", price: 200 },
  { name: "Mouse", price: 50 },
];

console.log(filterExpensive(expensiveProducts));

// Namespace test
console.log(MathUtils.divide(10, 2));
// console.log(MathUtils.divide(10, 0)); ❌ error