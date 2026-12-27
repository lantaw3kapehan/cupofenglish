-- Live on 27 Dec 2026 as migrations training_pay_when_feedback_saved_3829, training_pay_needs_video_and_feedback_3829b, training_no_manual_close_3830,
-- applicant_training_pay_needs_video_3831 and applicant_path_and_training_proof_3832. The full text is in supabase_migrations.schema_migrations (column statements).
-- Way back: drop triggers coe_training_close, coe_training_rec, coe_training_guard (sessions and records), coe_applicant_path (coe_interviews and staff).
select name, statements from supabase_migrations.schema_migrations where name ~ '_(3829|3829b|3830|3831|3832)$' order by version;
