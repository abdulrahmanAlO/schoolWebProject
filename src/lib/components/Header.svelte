
<script>
    import { accessGranted, password } from "$lib/stores/Authentification.svelte";
    let inputpassword=""
    function checkPassword() {
        if ( inputpassword===$password) {
            $accessGranted = true; // Zugriff gewähren, wenn das Passwort korrekt ist
        } else {
          alert("Falsches Passwort!"); // Warnung bei falschem Passwort
          $accessGranted = false;
        }
      }
      


</script>
<div>
    <a href="/">School Project</a>
    
    <!-- Eingabefeld und Schaltfläche zur Passwortprüfung -->
{#if !$accessGranted}
<div>
  <label for="password">Bitte Passwort eingeben:</label>
  <input type="password" bind:value={inputpassword} id="password" />
  <button on:click={checkPassword}>Zugang prüfen</button>
</div>
{/if}

<!-- Geschützter Bereich, der nur bei korrektem Passwort angezeigt wird -->
{#if $accessGranted}
  <div>
    <h2>Lösung der Aufgaben</h2>
    <p>Hier sind die Lösungen für die Aufgaben...</p>
    <a href="/Nachhilfematerial_fuer_fuenfte_Klasse_first_five.pdf"  download>Lösungen herunterladen</a>
    
  </div>
{/if}

    <table>
        <tbody>
            <tr>
                <td><img class="selected" src="ger.png"></td>
                <td><img src="en.png"></td>
            </tr>
        </tbody>
    </table>
</div>
<style>
    img {
        object-fit: contain;
        height: 2em;
        width: 2em;
        justify-content: right;
    }
    img.selected {
        background-color: black;
    }
    div {
        height: 4em;
        display: flex;
        align-items: center;
    }
    a {
        flex-grow: 1;
        font-weight: 700;
        font-size: xx-large;
        text-decoration: none;
        margin: 20px;
    }
    a:visited {
        color: black;
    }
    header {
        
    }
</style>