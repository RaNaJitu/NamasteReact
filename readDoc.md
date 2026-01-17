# Information About my Namaste React titorial

  - **Episode 5** why react is faster that thing will explaing
    ANS: React creating the vertual DOM and when ever state changes react update the vertual DOM first and then it compare with the real DOM and only update the part which is changed in real DOM this is called RECONCILIATION and it will work on diffreact algorithm (react fiber)

  - **Episode 6** tell all about React Hooks and how to render the component render fast whenever we change something 
    like useState have change the state then whole component will render
  - how to take a valuse from the search box and filter the data in set the filtered data
  - **Episode 6.1** He is explaing the how live api reponse will change how to work on that
  - **Episode 6.2** in swiggy api hit then it will throwing the CORS error that thing will resolve it 
  - **Episode 7** Routing and deep diving into Hooks
      - **useState Hooks** 
          - always define TOP of the functions because react has better understand propery has no inconsistancy
          - it is used to create local state veriable inside the finctional component
          - useState never use the inside the if/for/function/condition block because it will create inconsistancy programe
      - **useEffict Hooks** 
          - when useEffice is call : Every time my component is render at that time useEffice is call
          - if no dependency array useEffice will called on every render
          - if dependency array will empty [] => useEffect will called on initial render**(Just Once)**
          - it we have dependency array => whenever dependency will change useEffect called when dependency will change everytime 
      - **React Router**
          - Type of Routing
              - server side Routing
              - client side Routing
                  - client side routing is not call the newtwork call while changeing the page
          - Dynamic Routes