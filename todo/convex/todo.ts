import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
export const getTodos=query({
    handler:async(ctx)=>{
        const todos=await ctx.db.query("todo").order("desc").collect();
        return todos;
    }
})

export const addTodo=mutation({
    args:{
        text:v.string()
    },
    handler:async (ctx, args)=>{
        const todoId=await ctx.db.insert("todo", {
            text:args.text,
            isCompleted:false
        });
        return todoId;
    }
});

export const toggleTodo=mutation({
    args:{
        id:v.id("todo")
    },
    handler:async (ctx, args)=>{
        const todo=await ctx.db.get(args.id);
        if(!todo)
            throw new Error("Todo not found");
    await ctx.db.patch(args.id, {
        isCompleted:!todo.isCompleted   
    });
    }
});

export const deleteTodo=mutation({
    args:{
        id:v.id("todo")
    },
    handler:async (ctx, args)=>{
        await ctx.db.delete(args.id);
    }
});


export const updateTodo=mutation({
    args:{
        id:v.id("todo"),
        text:v.string()
    },
    handler:async (ctx, args)=>{
        await ctx.db.patch(args.id, {
            text:args.text
        });
    }  
});


export const clearAll=mutation({
    handler:async (ctx)=>{
        const completedTodos=await ctx.db.query("todo").collect();

        for(const todo of completedTodos){
            if(todo.isCompleted){
                await ctx.db.delete(todo._id);
            }
    }
    return {deleteCount :completedTodos.length};
    }
});
