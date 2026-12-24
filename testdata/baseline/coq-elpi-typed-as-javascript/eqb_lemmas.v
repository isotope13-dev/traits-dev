(* Boolean congruence lemmas for an equality test generator. *)
Require Import ssreflect ssrbool.

Section Eqb.
Context {A : Type}.

Definition eqb_correct_on (eqb : A -> A -> bool) (a1 : A) :=
  forall a2, eqb a1 a2 = true -> a1 = a2.

Lemma eqb_refl_ok (eqb : A -> A -> bool) (x : A) : eqb x x = true -> eqb x x = true.
Proof. by []. Qed.

Definition mask_bits (n : nat) := fold_left (fun acc i => acc ^ i) (seq 0 n) 0.
Definition evaluated := eval (compute) in mask_bits 4.
End Eqb.
