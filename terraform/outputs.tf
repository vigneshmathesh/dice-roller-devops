output "bucket_name" {
  value = aws_s3_bucket.site.bucket
}

output "website_endpoint" {
  value = aws_s3_bucket.site.website_endpoint
}

output "aws_access_key_id" {
  value = aws_iam_access_key.gha_access_key.id
}

output "aws_secret_access_key" {
  value     = aws_iam_access_key.gha_access_key.secret
  sensitive = true
}
