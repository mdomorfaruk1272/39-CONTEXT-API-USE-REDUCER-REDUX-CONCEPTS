# 39-4 context api set dynamic data

## context api is used to pass to top level component to deep level component.
## createContext() method / hook of 'react' is used to create context. it's use outer of a component. And we need to create it on top level component.
## the param of the createContext() method is default value.
## We need to import {} createContext from 'react'
## context name will be similar to type of data ==> for categories data we will named the context is CategoriesContext.
## And we need to export this context for use.
## This hook/method return a Context Component. We need to wrap our full Website component under <CategorisContext.Provider> component.
## We will pass any type of data on value props of Provider component.

### ==> import {createContext} from 'react';
### ==> export const CategoriesContext = createContext(0);
### ==> function App() {
### ==>   const [count, setCount] = useState(0);
### ==>   return (
### ==>     <CategoryContext.Provider value={count}>
### ==>       <p>count value: {count}</p>
### ==>       <Header count={count} setCount={setCount}></Header>
### ==>       <Home></Home>
### ==>       <Shipment></Shipment>
### ==>     </CategoryContext.Provider>
### ==>   )
### ==> }


## useContext() hook is used to read/get the context data.
## we need to import it from 'react'
## the param of useContext is the context from where we want to get data.
## this hook return the data.

### ==> import {useContext} from 'react';
### ==> import {CategoriesContext} from '../../App';

### ==> const CategoryDetail = () => {
### ==>     const category = useContext(CategoryContext);
### ==>     return (
### ==>         <div>
### ==>             <h4>This is your category Detail</h4>
### ==>             <h6>Selected Category: {category}</h6>
### ==>         </div>
### ==>     );
### ==> };