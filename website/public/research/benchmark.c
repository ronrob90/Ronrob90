#define _POSIX_C_SOURCE 200809L
#include <openssl/evp.h>
#include <openssl/err.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
#define N 2000
#define R 3
static double now(void){struct timespec t; clock_gettime(CLOCK_MONOTONIC,&t);return t.tv_sec+t.tv_nsec*1e-9;}
static void die(void){ERR_print_errors_fp(stderr);exit(1);}
static EVP_PKEY *key(const char *a){EVP_PKEY *p=NULL;if(!strcmp(a,"RSA-2048"))p=EVP_PKEY_Q_keygen(NULL,NULL,"RSA",(size_t)2048);else if(!strcmp(a,"ECDSA-P256"))p=EVP_PKEY_Q_keygen(NULL,NULL,"EC","prime256v1");else p=EVP_PKEY_Q_keygen(NULL,NULL,a);if(!p)die();return p;}
static size_t signmsg(EVP_PKEY *p,const EVP_MD *md,const unsigned char *m,size_t n,unsigned char *s,size_t cap){EVP_MD_CTX *c=EVP_MD_CTX_new();size_t l=cap;if(!c||EVP_DigestSignInit(c,NULL,md,NULL,p)!=1||EVP_DigestSign(c,s,&l,m,n)!=1)die();EVP_MD_CTX_free(c);return l;}
static int verify(EVP_PKEY *p,const EVP_MD *md,const unsigned char *m,size_t n,const unsigned char *s,size_t l){EVP_MD_CTX *c=EVP_MD_CTX_new();if(!c||EVP_DigestVerifyInit(c,NULL,md,NULL,p)!=1)die();int r=EVP_DigestVerify(c,s,l,m,n);EVP_MD_CTX_free(c);ERR_clear_error();return r;}
int main(void){const char *algs[]={"RSA-2048","ECDSA-P256","ML-DSA-44","ML-DSA-65"};unsigned char msg[256],bad[256],sig[8192],prev[8192];memset(msg,65,sizeof msg);memcpy(bad,msg,sizeof msg);bad[0]=66;fprintf(stderr,"%s\n",OpenSSL_version(OPENSSL_VERSION));puts("algorithm,round,n,sign_us,verify_us,mean_signature_bytes,valid_passes,tampered_rejected,wrong_key_rejected,cross_scheme_rejected");EVP_PKEY *legacy=key("ECDSA-P256");size_t pl=signmsg(legacy,EVP_sha256(),msg,sizeof msg,prev,sizeof prev);for(int r=1;r<=R;r++){for(int j=0;j<4;j++){int i=(j+r-1)%4;const char *a=algs[i];const EVP_MD *md=i<2?EVP_sha256():NULL;EVP_PKEY *p=key(a),*wrong=key(a);size_t l=0,total=0;double t=now();for(int k=0;k<N;k++){l=signmsg(p,md,msg,sizeof msg,sig,sizeof sig);total+=l;}double st=(now()-t)*1e6/N;t=now();int ok=0;for(int k=0;k<N;k++)ok+=verify(p,md,msg,sizeof msg,sig,l)==1;double vt=(now()-t)*1e6/N;int tam=verify(p,md,bad,sizeof bad,sig,l)!=1;int wk=verify(wrong,md,msg,sizeof msg,sig,l)!=1;int cross=i>=2?verify(p,md,msg,sizeof msg,prev,pl)!=1:-1;printf("%s,%d,%d,%.3f,%.3f,%.3f,%d,%d,%d,%d\n",a,r,N,st,vt,(double)total/N,ok,tam,wk,cross);fflush(stdout);EVP_PKEY_free(p);EVP_PKEY_free(wrong);}}EVP_PKEY_free(legacy);return 0;}
