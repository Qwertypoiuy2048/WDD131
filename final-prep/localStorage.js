// localStorage.getItem('myData', value)

const STORAGE_KEY = 'myData';

localStorage.setItem(STORAGE_KEY, JSON.stringify(myData));

myDataString = localStorage.getItem(STORAGE_KEY);

myData = myDataString ? JSON.parse(myDataString) : [];

myData.push({ name: 'John', age: 30 });


return MyData;
