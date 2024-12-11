<script>
    import { navigate } from 'svelte-routing'; // For navigation
  
    let username = '';
    let password = '';
    let error = '';
  
    const handleLogin = async () => {
      if (username && password) {
        try {
          const response = await fetch('/api/teacher-login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
          });
  
          if (response.ok) {
            navigate('/teacher-dashboard'); // Redirect to teacher dashboard
          } else {
            error = 'Invalid credentials. Please try again.';
          }
        } catch (err) {
          error = 'Something went wrong. Please try again later.';
        }
      } else {
        error = 'Please fill out all fields.';
      }
    };
  </script>
  
  <style>
    .login-container {
      max-width: 400px;
      margin: 0 auto;
      padding: 20px;
      border: 1px solid #ccc;
      border-radius: 5px;
      text-align: center;
    }
    input {
      width: 100%;
      padding: 10px;
      margin: 10px 0;
      border-radius: 5px;
      border: 1px solid #ccc;
    }
    button {
      width: 100%;
      padding: 10px;
      background-color: #007BFF;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
    }
    button:hover {
      background-color: #0056b3;
    }
    .error {
      color: red;
      font-size: 14px;
      margin-top: 10px;
    }
    h2 {
      margin-bottom: 20px;
    }
  </style>
  
  <div class="login-container">
    <h2>Teacher Login</h2>
  
    <!-- Input Fields -->
    <input type="text" bind:value={username} placeholder="Email or Username" />
    <input type="password" bind:value={password} placeholder="Password" />
  
    <!-- Error Message -->
    {#if error}
      <p class="error">{error}</p>
    {/if}
  
    <!-- Submit Button -->
    <button on:click={handleLogin}>Login</button>
  </div>