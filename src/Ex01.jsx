import { useEffect, useState } from "react";
import axios from "axios";

function Ex01() {
  let [emp, setEmp] = useState([]);

  let [id, setId] = useState("");
  let [nom, setNom] = useState("");
  let [prenom, setPrenom] = useState("");
  let [poste, setPoste] = useState("");
  let [codeDep, setCodeDep] = useState("");
  let [nomDep, setNomDep] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:8000/employes")
      .then((res) => setEmp(res.data))
      .catch((err) => console.error(err));
  }, []);

  let onChangeId = (e) => setId(e.target.value);
  let onChangeNom = (e) => setNom(e.target.value);
  let onChangePrenom = (e) => setPrenom(e.target.value);
  let onChangePoste = (e) => setPoste(e.target.value);
  let onChangeCodeDep = (e) => setCodeDep(e.target.value);
  let onChangeNomDep = (e) => setNomDep(e.target.value);

  let resetForm = () => {
    setId("");
    setNom("");
    setPrenom("");
    setPoste("");
    setCodeDep("");
    setNomDep("");
  };

  let ajoutEmployeSubmit = async (e) => {
    e.preventDefault();

    let empl = {
      id: id,
      nom: nom,
      prenom: prenom,
      poste: poste,
      departement: {
        codeDep: codeDep,
        nomDep: nomDep,
      },
    };

    if (!empl.id || !empl.nom) {
      alert("ID et Nom sont obligatoires");
      return;
    }

    try {
      let reponse = await axios.post(
        "http://localhost:8000/employes",
        empl
      );

      setEmp([...emp, reponse.data]);
      resetForm();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l'ajout");
    }
  };

  let handleSupprimer = async (idSup) => {
    if (!confirm("Supprimer cet employé ?")) return;

    try {
      await axios.delete(`http://localhost:8000/employes/${idSup}`);
      setEmp(emp.filter((v, i) => v.id != idSup));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>Gestion des employés</h1>
      <hr />

      <form
        onSubmit={ajoutEmployeSubmit}
        style={{ margin: "0 auto", width: 500 }}
      >
        <table
          border="1"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <tbody>
            <tr>
              <th>ID :</th>
              <td>
                <input
                  type="text"
                  value={id}
                  onChange={onChangeId}
                  placeholder="ID"
                />
              </td>
            </tr>

            <tr>
              <th>Nom :</th>
              <td>
                <input
                  type="text"
                  value={nom}
                  onChange={onChangeNom}
                  placeholder="Nom"
                />
              </td>
            </tr>

            <tr>
              <th>Prénom :</th>
              <td>
                <input
                  type="text"
                  value={prenom}
                  onChange={onChangePrenom}
                  placeholder="Prenom"
                />
              </td>
            </tr>

            <tr>
              <th>Poste :</th>
              <td>
                <input
                  type="text"
                  value={poste}
                  onChange={onChangePoste}
                  placeholder="Poste"
                />
              </td>
            </tr>

            <tr>
              <th>Code Département :</th>
              <td>
                <input
                  type="text"
                  value={codeDep}
                  onChange={onChangeCodeDep}
                  placeholder="CodeDep"
                />
              </td>
            </tr>

            <tr>
              <th>Nom Département :</th>
              <td>
                <input
                  type="text"
                  value={nomDep}
                  onChange={onChangeNomDep}
                  placeholder="NomDep"
                />
              </td>
            </tr>

            <tr>
              <th></th>
              <td>
                <button type="submit">Ajouter</button>
              </td>
            </tr>
          </tbody>
        </table>
      </form>

      <h2>Liste des Employés :</h2>

      <table
        border="1"
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "#222",
          color: "#fff",
        }}
      >
        <thead>
          <tr>
            <th>Id</th>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Poste</th>
            <th>Département</th>
            <th>Opérations</th>
          </tr>
        </thead>

        <tbody>
          {emp.length > 0 ? (
            emp.map((v, i) => (
              <tr key={v.id}>
                <td>{v.id}</td>
                <td>{v.nom}</td>
                <td>{v.prenom}</td>
                <td>{v.poste}</td>
                <td>{v.departement.nomDep}</td>
                <td>
                  <button onClick={() => handleSupprimer(v.id)}>
                    Supprimer
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                Base vide !!
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Ex01;