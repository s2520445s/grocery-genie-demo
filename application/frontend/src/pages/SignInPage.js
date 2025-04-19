// 'use client';

// import { Link } from 'react-router-dom';
// import { Button } from "@/components/ui/button";
// import { MapPin } from "lucide-react";
// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function SignInPage() {
//     const router = useRouter();
//     const [signingIn, setSigningIn] = useState(false);
//     const [error, setError] = useState<string | null>(null);
    
//     const handleSignIn = async (e) => {
//       e.preventDefault();
//       setSigningIn(true);
//       setError(null);
      
//       const formData = new FormData(e.target);
//       const data = {
//         email: formData.get("email"),
//         password: formData.get("password"),
//       };
      
//       // try {
//       //   const response = await fetch("http://127.0.0.1:8000/api/signin", {
//       //     method: "POST",
//       //     headers: { "Content-Type": "application/json" },
//       //     body: JSON.stringify(data),
//       //   });

//   //       if (!response.ok) {
//   //         throw new Error("Sign-in failed");
//   //       }

//   //       localStorage.setItem('lastSignIn', Date.now().toString());
        
//   //       window.dispatchEvent(new Event('storage'));
        
//   //       router.push("/");
        
//   //     } catch (error) {
//   //       console.error("Sign-in error:", error);
//   //       setError(error instanceof Error ? error.message : "Sign-in failed");
//   //     } finally {
//   //       setSigningIn(false);
//   //     }
//   //   };

//     return (
//       <div className="flex min-h-screen items-center justify-center px-4 py-12">
//         <div className="w-full max-w-md space-y-8">
//           <div className="flex flex-col items-center text-center">
//             <Link href="/" className="flex items-center mb-4">
//               <MapPin className="h-10 w-10 text-primary" />
//               <span className="ml-2 text-2xl font-bold">GroceryGenie</span>
//             </Link>
//             <h1 className="text-3xl font-bold mb-2">Sign In to Your Account</h1>
            
//             {error && (
//               <div className="w-full bg-red-100 text-red-800 p-4 rounded">
//                 {error}
//               </div>
//             )}
            
//             <form className="w-full space-y-4" onSubmit={handleSignIn}>
//               <input 
//                 className="w-full border rounded px-3 py-2" 
//                 type="email" 
//                 name="email" 
//                 placeholder="Email" 
//                 required 
//               />
//               <input 
//                 className="w-full border rounded px-3 py-2" 
//                 type="password" 
//                 name="password" 
//                 placeholder="Password" 
//                 required 
//               />
//               <Button 
//                 type="submit" 
//                 className="w-full mt-2" 
//                 disabled={signingIn}
//               >
//                 {signingIn ? "Signing In..." : "Sign In"}
//               </Button>
//             </form>
//           </div>
//           <div className="text-center mt-4">
//             <p>Don't have an account? <Link href="/signup" className="text-blue-500">Sign up here</Link></p>
//           </div>
//         </div>
//       </div>
//     );
//   }
// }


import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function SignInPage() {
  const navigate = useNavigate();
  const [signingIn, setSigningIn] = useState(false);
  const [error, setError] = useState(null);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setSigningIn(true);
    setError(null);

    const formData = new FormData(e.target);
    const data = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    try {
      const response = await fetch("http://127.0.0.1:8000/api/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Sign-in failed");
      }

      localStorage.setItem("lastSignIn", Date.now().toString());
      window.dispatchEvent(new Event("storage"));
      navigate("/");
    } catch (error) {
      console.error("Sign-in error:", error);
      setError(error.message || "Sign-in failed");
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="w-100" style={{ maxWidth: '400px' }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold">GroceryGenie 🛒</h2>
          <p className="fs-5">Sign In to Your Account</p>
        </div>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSignIn}>
          <div className="mb-3">
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="form-control"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-success w-100"
            disabled={signingIn}
          >
            {signingIn ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="text-center mt-3">
          <p>
            Don’t have an account?{' '}
            <Link to="/signup" className="text-decoration-none text-primary">
              Sign up here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
